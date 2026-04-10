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

app.get('/api/v1/registry/:category', (req, res) => {
  try {
    const skills = loadCategory(req.params.category);
    res.json({ category: req.params.category, count: skills.length, skills });
  } catch { res.status(404).json({ error: `Category '${req.params.category}' not found` }); }
});

app.get('/api/v1/discovery/endpoints', (_req, res) => {
  res.json({ endpoints: loadEndpoints() });
});

app.post('/api/v1/discovery/probe', async (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: 'Missing required field: url' });
  try {
    const skills = await discoverFromEndpoint(url);
    res.json({ endpoint: url, discovered: skills.length, skills });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/v1/analyze', async (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: 'Missing required field: url' });
  try {
    const scan = await scanRepo(url);
    const stack = detectStack(scan);
    const gaps = analyzeGaps(scan, stack);
    const registry = await loadAllSkills();
    const scored = registry.map(skill => ({ ...skill, score: scoreSkill(skill, scan, stack, gaps) }));
    const recommendations = filterAndRank(scored);
    res.json({ repo: url, date: new Date().toISOString().split('T')[0], stack, gaps: gaps.gaps, existing: gaps.existing, recommendations });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/v1/quick', async (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: 'Missing required field: url' });
  try {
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
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.listen(PORT, () => {
  console.log(`\n  repo-skill-advisor API running on http://localhost:${PORT}`);
  console.log(`   Health:   GET  /health`);
  console.log(`   Registry:  GET  /api/v1/registry`);
  console.log(`   Analyze:   POST /api/v1/analyze            { "url": "..." }`);
  console.log(`   Quick:     POST /api/v1/quick              { "url": "..." }`);
  console.log(`   Discovery: GET  /api/v1/discovery/endpoints`);
  console.log(`   Probe:     POST /api/v1/discovery/probe    { "url": "..." }\n`);
});

module.exports = app;
