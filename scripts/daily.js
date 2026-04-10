#!/usr/bin/env node

/**
 * daily.js — Daily delta report: what changed, what to add/remove
 * Usage: node scripts/daily.js <github-repo-url>
 */

const { runHook } = require('./lib/hooks');

const REPO_URL = process.argv[2];
if (!REPO_URL) {
  console.error('Usage: node scripts/daily.js <github-repo-url>');
  process.exit(1);
}

async function main() {
  console.log(`\n  Daily Report: ${REPO_URL}\n`);

  const context = await runHook('pre-daily', { repoUrl: REPO_URL });
  const previousReport = context?.previousReport || null;

  const { detectStack, analyzeGaps } = require('./analyze');
  const { scanRepo } = require('./lib/scanner');
  const { loadAllSkills, scoreSkill, filterAndRank } = require('./lib/engine');
  const { renderReport } = require('./lib/renderer');

  const scan = await scanRepo(REPO_URL);
  const stack = detectStack(scan);
  const gaps = analyzeGaps(scan, stack);
  const registry = await loadAllSkills();
  const scored = registry.map(skill => ({
    ...skill, score: scoreSkill(skill, scan, stack, gaps)
  }));
  const recommendations = filterAndRank(scored);
  const delta = computeDelta(previousReport, recommendations);

  const report = renderReport('daily', {
    repoUrl: REPO_URL, scan, stack, gaps, recommendations, delta,
    date: new Date().toISOString().split('T')[0]
  });

  console.log(report);
  await runHook('post-analysis', { repoUrl: REPO_URL, report, recommendations });
  return report;
}

function computeDelta(previous, current) {
  if (!previous) {
    return {
      newToday: current.mustHave.map(s => s.name).concat(current.niceToHave.map(s => s.name)),
      stillValid: [], remove: [], watchLater: []
    };
  }
  const prevNames = new Set([
    ...(previous.mustHave || []).map(s => s.name),
    ...(previous.niceToHave || []).map(s => s.name)
  ]);
  const currNames = new Set([
    ...current.mustHave.map(s => s.name),
    ...current.niceToHave.map(s => s.name)
  ]);
  return {
    newToday: [...currNames].filter(n => !prevNames.has(n)),
    stillValid: [...currNames].filter(n => prevNames.has(n)),
    remove: [...prevNames].filter(n => !currNames.has(n)),
    watchLater: []
  };
}

main().catch(err => { console.error('Daily report failed:', err.message); process.exit(1); });
