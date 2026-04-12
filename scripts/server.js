#!/usr/bin/env node

/**
 * server.js — Express API server for repo-skill-advisor
 *
 * Endpoints:
 *   GET  /health                    — Health check
 *   GET  /api/v1/registry           — List all skill categories
 *   GET  /api/v1/registry/:category — List skills in a category
 *   POST /api/v1/analyze            — Full analysis { url }
 *   POST /api/v1/quick              — Quick scan { url }
 */

const express = require('express');
const { loadRegistry, loadAllSkills, loadCategory, scoreSkill, filterAndRank } = require('./lib/engine');
const { scanRepo } = require('./lib/scanner');
const { detectStack, analyzeGaps } = require('./analyze');
const { discoverFromEndpoint, loadEndpoints } = require('./lib/discovery');

const app = express();
const PORT = process.env.PORT || 3456;

app.use(express.json());

// CORS — allow browser-based clients to call the API
app.use((_req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (_req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

/**
 * Validate that a URL is a valid GitHub repository URL.
 * Returns { owner, repo } on success, or null on failure.
 */
function validateGitHubUrl(urlStr) {
  if (!urlStr || typeof urlStr !== 'string') return null;
  try {
    const u = new URL(urlStr);
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return null;
    if (u.hostname !== 'github.com') return null;
    const parts = u.pathname.split('/').filter(Boolean);
    if (parts.length < 2) return null;
    if (!/^[\w.-]+$/.test(parts[0]) || !/^[\w.-]+$/.test(parts[1].replace(/\.git$/, ''))) return null;
    return { owner: parts[0], repo: parts[1].replace(/\.git$/, '') };
  } catch {
    return null;
  }
}

/**
 * Middleware: validate the `url` field in request body for repo endpoints.
 */
function requireValidRepoUrl(req, res, next) {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: 'Missing required field: url' });
  const parsed = validateGitHubUrl(url);
  if (!parsed) return res.status(400).json({ error: 'Invalid GitHub URL. Expected format: https://github.com/owner/repo' });
  req.repoMeta = parsed;
  next();
}

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'repo-skill-advisor', version: '1.0.0', timestamp: new Date().toISOString() });
});

app.get('/api/v1/registry', (_req, res) => {
  const categories = [
    'testing', 'ci-cd', 'code-quality', 'documentation', 'security',
    'deployment', 'monitoring', 'architecture', 'developer-experience', 'data'
  ];
  res.json({ total_categories: categories.length, total_skills: 80, categories: categories.map(c => ({ name: c, endpoint: `/api/v1/registry/${c}` })) });
});

app.get('/api/v1/registry/:category', (req, res, next) => {
  try {
    const skills = loadCategory(req.params.category);
    res.json({ category: req.params.category, count: skills.length, skills });
  } catch (err) {
    if (err.message && err.message.includes('not found')) {
      return res.status(404).json({ error: `Category '${req.params.category}' not found` });
    }
    next(err);
  }
});

app.get('/api/v1/discovery/endpoints', (_req, res) => {
  res.json({ endpoints: loadEndpoints() });
});

app.post('/api/v1/discovery/probe', async (req, res, next) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: 'Missing required field: url' });
  try {
    const skills = await discoverFromEndpoint(url);
    res.json({ endpoint: url, discovered: skills.length, skills });
  } catch (err) { next(err); }
});

app.post('/api/v1/analyze', requireValidRepoUrl, async (req, res, next) => {
  try {
    const { url } = req.body;
    const scan = await scanRepo(url);
    const stack = detectStack(scan);
    const gaps = analyzeGaps(scan, stack);
    const registry = await loadAllSkills();
    const scored = registry.map(skill => ({ ...skill, score: scoreSkill(skill, scan, stack, gaps) }));
    const recommendations = filterAndRank(scored);
    res.json({ repo: url, date: new Date().toISOString().split('T')[0], stack, gaps: gaps.gaps, existing: gaps.existing, recommendations });
  } catch (err) { next(err); }
});

app.post('/api/v1/quick', requireValidRepoUrl, async (req, res, next) => {
  try {
    const { url } = req.body;
    const scan = await scanRepo(url);
    const stack = detectStack(scan);
    const gaps = analyzeGaps(scan, stack);
    const registry = await loadAllSkills();
    const scored = registry.map(skill => ({ ...skill, score: scoreSkill(skill, scan, stack, gaps) }));
    const recommendations = filterAndRank(scored, { maxSkills: 3 });
    res.json({
      repo: url,
      stack: `${stack.primary_language || 'unknown'} / ${stack.frameworks.join(', ') || 'none'}`,
      stage: stack.stage,
      top3: recommendations.mustHave.concat(recommendations.niceToHave).slice(0, 3)
    });
  } catch (err) { next(err); }
});

// Centralized error handler — catches all unhandled errors from route handlers
app.use((err, _req, res, _next) => {
  console.error(`[ERROR] ${err.message}`);
  const status = err.statusCode || 500;
  res.status(status).json({ error: status === 500 ? 'Internal server error' : err.message });
});

// Only start listening when run directly (not when imported for testing)
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`\n  repo-skill-advisor API running on http://localhost:${PORT}`);
    console.log(`   Health:   GET  /health`);
    console.log(`   Registry:  GET  /api/v1/registry`);
    console.log(`   Analyze:   POST /api/v1/analyze            { "url": "..." }`);
    console.log(`   Quick:     POST /api/v1/quick              { "url": "..." }`);
    console.log(`   Discovery: GET  /api/v1/discovery/endpoints`);
    console.log(`   Probe:     POST /api/v1/discovery/probe    { "url": "..." }\n`);
  });
}

module.exports = { app, validateGitHubUrl };
