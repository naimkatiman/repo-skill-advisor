/**
 * discovery.js — External skill discovery via Cloudflare agent-skills-discovery-rfc
 * Fetches skills from /.well-known/agent-skills/index.json endpoints
 * and normalizes them into the internal skill schema for scoring.
 */

const https = require('https');
const http = require('http');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const ENDPOINTS_FILE = path.join(__dirname, 'discovery-endpoints.json');
const FETCH_TIMEOUT = 5000;

/**
 * Load configured discovery endpoints from file and/or env var
 */
function loadEndpoints() {
  const endpoints = [];

  // From config file
  if (fs.existsSync(ENDPOINTS_FILE)) {
    try {
      const config = JSON.parse(fs.readFileSync(ENDPOINTS_FILE, 'utf-8'));
      if (Array.isArray(config.endpoints)) {
        endpoints.push(...config.endpoints);
      }
    } catch { /* skip malformed config */ }
  }

  // From env var (comma-separated)
  const envEndpoints = process.env.RSA_DISCOVERY_ENDPOINTS;
  if (envEndpoints) {
    endpoints.push(...envEndpoints.split(',').map(e => e.trim()).filter(Boolean));
  }

  return [...new Set(endpoints)];
}

/**
 * Fetch a URL with timeout, return { data, raw } or null on failure
 */
function fetchUrl(url) {
  return new Promise(resolve => {
    const client = url.startsWith('https') ? https : http;
    const req = client.get(url, { timeout: FETCH_TIMEOUT }, res => {
      if (res.statusCode < 200 || res.statusCode >= 300) {
        res.resume();
        return resolve(null);
      }
      const chunks = [];
      res.on('data', chunk => chunks.push(chunk));
      res.on('end', () => {
        const raw = Buffer.concat(chunks);
        try { resolve({ data: JSON.parse(raw.toString()), raw }); }
        catch { resolve({ data: null, raw }); }
      });
    });
    req.on('error', () => resolve(null));
    req.on('timeout', () => { req.destroy(); resolve(null); });
  });
}

/**
 * Fetch raw text content from a URL
 */
function fetchText(url) {
  return new Promise(resolve => {
    const client = url.startsWith('https') ? https : http;
    const req = client.get(url, { timeout: FETCH_TIMEOUT }, res => {
      if (res.statusCode < 200 || res.statusCode >= 300) {
        res.resume();
        return resolve(null);
      }
      const chunks = [];
      res.on('data', chunk => chunks.push(chunk));
      res.on('end', () => resolve(Buffer.concat(chunks).toString()));
    });
    req.on('error', () => resolve(null));
    req.on('timeout', () => { req.destroy(); resolve(null); });
  });
}

/**
 * Verify SHA-256 digest of content against expected hash
 */
function verifyDigest(content, expectedDigest) {
  if (!expectedDigest) return true;
  const hash = expectedDigest.replace(/^sha256:/, '');
  const actual = crypto.createHash('sha256').update(content).digest('hex');
  return actual === hash;
}

/**
 * Parse YAML-like frontmatter from SKILL.md content
 * Handles --- delimited frontmatter blocks
 */
function parseFrontmatter(content) {
  const match = content.match(/^---\s*\n([\s\S]*?)\n---/);
  if (!match) return {};

  const meta = {};
  for (const line of match[1].split('\n')) {
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim();
    let val = line.slice(colonIdx + 1).trim();
    // Parse arrays like [a, b, c]
    if (val.startsWith('[') && val.endsWith(']')) {
      val = val.slice(1, -1).split(',').map(s => s.trim()).filter(Boolean);
    }
    meta[key] = val;
  }
  return meta;
}

/**
 * Normalize an external skill entry into our internal schema.
 * Combines index metadata + SKILL.md frontmatter.
 */
function normalizeSkill(indexEntry, frontmatter) {
  const fm = frontmatter || {};
  const name = indexEntry.name || fm.name || 'unknown';

  return {
    name: name,
    display: fm.display || fm.title || indexEntry.display_name || name,
    description: fm.description || indexEntry.description || '',
    category: fm.category || 'external',
    stacks: Array.isArray(fm.stacks) ? fm.stacks : ['all'],
    stages: Array.isArray(fm.stages) ? fm.stages : ['build'],
    complexity: fm.complexity || 'intermediate',
    tags: Array.isArray(fm.tags) ? fm.tags : [fm.category || 'external'],
    solves: fm.solves || fm.description || indexEntry.description || '',
    evidenceSignals: Array.isArray(fm.evidence_signals) ? fm.evidence_signals : [],
    antiSignals: Array.isArray(fm.anti_signals) ? fm.anti_signals : [],
    source: 'external',
    sourceUrl: indexEntry.content_url || null
  };
}

/**
 * Discover skills from a single endpoint's index.json
 */
async function discoverFromEndpoint(baseUrl) {
  const cleanUrl = baseUrl.replace(/\/+$/, '');
  const indexUrl = `${cleanUrl}/.well-known/agent-skills/index.json`;

  const result = await fetchUrl(indexUrl);
  if (!result || !result.data) return [];

  // Spec: index can be { skills: [...] } or a bare array
  const index = Array.isArray(result.data) ? result.data
    : (result.data.skills || []);

  const skills = [];

  for (const entry of index) {
    if (!entry.name) continue;

    // Fetch the skill's SKILL.md content if content_url is provided
    let frontmatter = {};
    if (entry.content_url) {
      const content = await fetchText(entry.content_url);
      if (content) {
        // Verify integrity if digest provided
        if (entry.digest && !verifyDigest(content, entry.digest)) {
          continue; // skip tampered skills
        }
        frontmatter = parseFrontmatter(content);
      }
    }

    const skill = normalizeSkill(entry, frontmatter);
    if (skill.name && skill.description) {
      skills.push(skill);
    }
  }

  return skills;
}

/**
 * Discover skills from all configured endpoints
 * Returns array of normalized skill objects ready for scoring
 */
async function discoverSkills(endpoints) {
  if (!endpoints || endpoints.length === 0) return [];

  const results = await Promise.allSettled(
    endpoints.map(ep => discoverFromEndpoint(ep))
  );

  const skills = [];
  const seen = new Set();

  for (const result of results) {
    if (result.status !== 'fulfilled') continue;
    for (const skill of result.value) {
      if (!seen.has(skill.name)) {
        seen.add(skill.name);
        skills.push(skill);
      }
    }
  }

  return skills;
}

module.exports = {
  discoverSkills,
  discoverFromEndpoint,
  loadEndpoints,
  fetchUrl,
  fetchText,
  verifyDigest,
  parseFrontmatter,
  normalizeSkill
};
