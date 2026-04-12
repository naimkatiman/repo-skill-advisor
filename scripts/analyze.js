#!/usr/bin/env node

/**
 * analyze.js — Full repo analysis with skill recommendations
 * Usage: node scripts/analyze.js <github-repo-url>
 */

const path = require('path');
const { loadAllSkills, scoreSkill, filterAndRank } = require('./lib/engine');
const { scanRepo } = require('./lib/scanner');
const { renderReport } = require('./lib/renderer');
const { runHook } = require('./lib/hooks');

const REPO_URL = process.argv[2];

if (require.main === module && !REPO_URL) {
  console.error('Usage: node scripts/analyze.js <github-repo-url>');
  console.error('Example: node scripts/analyze.js https://github.com/user/repo');
  process.exit(1);
}

async function main() {
  console.log(`\n  Analyzing: ${REPO_URL}\n`);

  await runHook('pre-analysis', { repoUrl: REPO_URL });

  console.log('  [1/6] Scanning repository structure...');
  const scan = await scanRepo(REPO_URL);

  console.log('  [2/6] Detecting technology stack...');
  const stack = detectStack(scan);

  console.log('  [3/6] Analyzing capability gaps...');
  const gaps = analyzeGaps(scan, stack);

  console.log('  [4/6] Matching skills from registry + discovery...');
  const registry = await loadAllSkills();
  const scored = registry.map(skill => ({
    ...skill,
    score: scoreSkill(skill, scan, stack, gaps)
  }));

  console.log('  [5/6] Ranking and filtering...');
  const recommendations = filterAndRank(scored);

  console.log('  [6/6] Generating report...\n');
  const report = renderReport('full', {
    repoUrl: REPO_URL, scan, stack, gaps, recommendations,
    date: new Date().toISOString().split('T')[0]
  });

  console.log(report);
  await runHook('post-analysis', { repoUrl: REPO_URL, report, recommendations });
  return { report, recommendations };
}

function detectStack(scan) {
  const stack = {
    primary_language: null, languages: [], frameworks: [], tools: [],
    database: [], deployment: [], stage: 'idea', maturity: 0
  };

  const langMap = {
    '.ts': 'typescript', '.tsx': 'typescript', '.js': 'javascript', '.jsx': 'javascript',
    '.py': 'python', '.rs': 'rust', '.go': 'go', '.rb': 'ruby',
    '.java': 'java', '.kt': 'kotlin', '.cs': 'csharp', '.php': 'php'
  };

  const langCounts = {};
  for (const file of scan.files || []) {
    const ext = path.extname(file);
    if (langMap[ext]) langCounts[langMap[ext]] = (langCounts[langMap[ext]] || 0) + 1;
  }

  const sorted = Object.entries(langCounts).sort((a, b) => b[1] - a[1]);
  if (sorted.length > 0) {
    stack.primary_language = sorted[0][0];
    stack.languages = sorted.map(([lang]) => lang);
  }

  const kf = scan.keyFiles || {};
  if (kf['next.config.js'] || kf['next.config.ts'] || kf['next.config.mjs']) stack.frameworks.push('next.js');
  if (kf['vite.config.ts'] || kf['vite.config.js']) stack.frameworks.push('vite');
  if (kf['angular.json']) stack.frameworks.push('angular');
  if (kf['nuxt.config.ts']) stack.frameworks.push('nuxt');
  if (kf['astro.config.mjs']) stack.frameworks.push('astro');
  if (kf['manage.py']) stack.frameworks.push('django');
  if (kf['Cargo.toml']) stack.frameworks.push('rust');
  if (kf['go.mod']) stack.frameworks.push('go');

  if (kf['package.json']) stack.tools.push('npm');
  if (kf['Dockerfile']) stack.tools.push('docker');
  if (kf['docker-compose.yml']) stack.tools.push('docker-compose');

  if (kf['fly.toml']) stack.deployment.push('fly.io');
  if (kf['railway.toml']) stack.deployment.push('railway');
  if (kf['vercel.json']) stack.deployment.push('vercel');
  if (kf['netlify.toml']) stack.deployment.push('netlify');

  if (scan.readme) {
    if (/supabase/i.test(scan.readme)) stack.database.push('supabase');
    if (/postgres/i.test(scan.readme)) stack.database.push('postgresql');
    if (/mongodb|mongo/i.test(scan.readme)) stack.database.push('mongodb');
    if (/redis/i.test(scan.readme)) stack.database.push('redis');
  }

  let m = 0;
  if (scan.commitCount > 100) m += 2; else if (scan.commitCount > 20) m += 1;
  if (scan.hasCI) m += 2;
  if (scan.hasTests) m += 2;
  if (scan.hasDocs) m += 1;
  if (scan.hasDocker) m += 1;
  if (scan.hasReadme) m += 1;
  if (scan.contributorCount > 1) m += 1;
  stack.maturity = m;

  if (m <= 1) stack.stage = 'idea';
  else if (m <= 3) stack.stage = 'setup';
  else if (m <= 5) stack.stage = 'build';
  else if (m <= 7) stack.stage = 'ship';
  else stack.stage = 'maintain';

  return stack;
}

function analyzeGaps(scan, stack) {
  const gaps = [];
  const existing = [];

  const check = (condition, cap, severity, baseline) => {
    if (!condition) gaps.push({ capability: cap, severity, baseline });
    else existing.push({ capability: cap, quality: 'present' });
  };

  check(scan.hasReadme, 'README', 'critical', 'universal');
  check(scan.hasLicense, 'License', 'high', 'universal');
  check(scan.hasTests, 'Testing', 'critical', 'universal');
  check(scan.hasCI, 'CI/CD', 'high', 'universal');
  check(scan.hasLinter, 'Linting', 'medium', 'universal');

  if (!scan.hasDocker && stack.stage !== 'idea' && stack.stage !== 'setup')
    gaps.push({ capability: 'Docker', severity: 'medium', baseline: 'production' });

  if (!scan.hasEnvExample && stack.database.length > 0)
    gaps.push({ capability: 'Environment Management', severity: 'high', baseline: 'production' });

  if (!scan.hasSecurity && scan.commitCount > 50)
    gaps.push({ capability: 'Security Policy', severity: 'medium', baseline: 'production' });

  if (!scan.hasContributing && scan.contributorCount > 1)
    gaps.push({ capability: 'Contributing Guide', severity: 'medium', baseline: 'community' });

  return { gaps, existing };
}

if (require.main === module) {
  main().catch(err => { console.error('Analysis failed:', err.message); process.exit(1); });
}
module.exports = { detectStack, analyzeGaps };
