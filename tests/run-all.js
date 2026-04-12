#!/usr/bin/env node

/**
 * run-all.js — Test suite for repo-skill-advisor
 * Runs all validation and unit tests
 */

let passed = 0;
let failed = 0;
const failures = [];

function test(name, fn) {
  try {
    fn();
    passed++;
    console.log(`  PASS  ${name}`);
  } catch (err) {
    failed++;
    failures.push({ name, error: err.message });
    console.log(`  FAIL  ${name}`);
    console.log(`         ${err.message}`);
  }
}

function assert(condition, message) {
  if (!condition) throw new Error(message || 'Assertion failed');
}

function assertEqual(actual, expected, message) {
  if (actual !== expected) throw new Error(message || `Expected ${expected}, got ${actual}`);
}

// ─────────────────────────────────────────
// Registry Tests
// ─────────────────────────────────────────

console.log('\n  Registry Tests\n');

const { loadRegistry, loadCategory } = require('../scripts/lib/engine');

test('loadRegistry returns all skills', () => {
  const skills = loadRegistry();
  assert(skills.length >= 70, `Expected >= 70 skills, got ${skills.length}`);
});

test('loadRegistry returns exactly 80 skills', () => {
  const skills = loadRegistry();
  assertEqual(skills.length, 80, `Expected 80 skills, got ${skills.length}`);
});

test('every skill has required fields', () => {
  const skills = loadRegistry();
  for (const skill of skills) {
    assert(skill.name, `Skill missing name`);
    assert(skill.display, `Skill ${skill.name} missing display name`);
    assert(skill.description, `Skill ${skill.name} missing description`);
    assert(skill.category, `Skill ${skill.name} missing category`);
    assert(skill.complexity, `Skill ${skill.name} missing complexity`);
    assert(skill.solves, `Skill ${skill.name} missing solves`);
  }
});

test('every skill has valid complexity', () => {
  const valid = ['beginner', 'intermediate', 'advanced'];
  for (const skill of loadRegistry()) {
    assert(valid.includes(skill.complexity), `Skill ${skill.name} has invalid complexity: ${skill.complexity}`);
  }
});

test('every skill has stacks array', () => {
  for (const skill of loadRegistry()) {
    assert(Array.isArray(skill.stacks), `Skill ${skill.name} missing stacks array`);
    assert(skill.stacks.length > 0, `Skill ${skill.name} has empty stacks`);
  }
});

test('every skill has stages array', () => {
  const validStages = ['idea', 'setup', 'build', 'refactor', 'ship', 'maintain'];
  for (const skill of loadRegistry()) {
    assert(Array.isArray(skill.stages), `Skill ${skill.name} missing stages array`);
    for (const stage of skill.stages) {
      assert(validStages.includes(stage), `Skill ${skill.name} has invalid stage: ${stage}`);
    }
  }
});

test('all 10 categories load', () => {
  const categories = ['testing', 'ci-cd', 'code-quality', 'documentation', 'security', 'deployment', 'monitoring', 'architecture', 'developer-experience', 'data'];
  for (const cat of categories) {
    const skills = loadCategory(cat);
    assert(skills.length > 0, `Category ${cat} is empty`);
  }
});

test('each category has exactly 8 skills', () => {
  const categories = ['testing', 'ci-cd', 'code-quality', 'documentation', 'security', 'deployment', 'monitoring', 'architecture', 'developer-experience', 'data'];
  for (const cat of categories) {
    assertEqual(loadCategory(cat).length, 8, `Category ${cat} has ${loadCategory(cat).length} skills, expected 8`);
  }
});

test('no duplicate skill names', () => {
  const names = loadRegistry().map(s => s.name);
  const dupes = names.filter((n, i) => names.indexOf(n) !== i);
  assert(dupes.length === 0, `Duplicate skill names: ${dupes.join(', ')}`);
});

test('invalid category throws error', () => {
  let threw = false;
  try { loadCategory('nonexistent'); } catch { threw = true; }
  assert(threw, 'Expected error for invalid category');
});

// ─────────────────────────────────────────
// Scoring Tests
// ─────────────────────────────────────────

console.log('\n  Scoring Tests\n');

const { scoreSkill, filterAndRank, MUST_HAVE_THRESHOLD, NICE_TO_HAVE_THRESHOLD, MAX_SKILLS } = require('../scripts/lib/engine');

test('scoreSkill returns all 6 axes + total', () => {
  const skill = { name: 'test', stacks: ['all'], stages: ['build'], complexity: 'beginner', tags: ['testing'], solves: 'testing', evidenceSignals: [], antiSignals: [] };
  const scan = { hasTests: false, hasCI: false, hasDocker: false, hasLinter: false, files: [], keyFiles: {} };
  const stack = { primary_language: 'javascript', languages: ['javascript'], frameworks: [], stage: 'build' };
  const gaps = { gaps: [{ capability: 'Testing', severity: 'critical' }], existing: [] };
  const score = scoreSkill(skill, scan, stack, gaps);
  assert(score.directFit !== undefined, 'Missing directFit');
  assert(score.usefulness !== undefined, 'Missing usefulness');
  assert(score.timeSaved !== undefined, 'Missing timeSaved');
  assert(score.mistakeReduction !== undefined, 'Missing mistakeReduction');
  assert(score.beginnerFriendly !== undefined, 'Missing beginnerFriendly');
  assert(score.stageFit !== undefined, 'Missing stageFit');
  assert(score.total !== undefined, 'Missing total');
});

test('scores are bounded 0-10 per axis', () => {
  const skill = { name: 'test', stacks: ['typescript'], stages: ['build'], complexity: 'beginner', tags: ['testing'], solves: 'Testing', evidenceSignals: ['no test files'], antiSignals: [] };
  const scan = { hasTests: false, hasCI: false, hasDocker: false, hasLinter: false, files: [], keyFiles: {} };
  const stack = { primary_language: 'typescript', languages: ['typescript'], frameworks: [], stage: 'build' };
  const gaps = { gaps: [{ capability: 'Testing', severity: 'critical' }], existing: [] };
  const score = scoreSkill(skill, scan, stack, gaps);
  for (const [key, val] of Object.entries(score)) {
    if (key === 'total') continue;
    assert(val >= 0 && val <= 10, `${key} score ${val} out of bounds`);
  }
});

test('filterAndRank respects MAX_SKILLS limit', () => {
  const skills = Array.from({ length: 20 }, (_, i) => ({
    name: `skill-${i}`, tags: [`tag-${i}`],
    score: { directFit: 8, usefulness: 8, timeSaved: 8, mistakeReduction: 8, beginnerFriendly: 8, stageFit: 8, total: 48 }
  }));
  const result = filterAndRank(skills);
  assert(result.mustHave.length + result.niceToHave.length <= MAX_SKILLS, `Exceeded MAX_SKILLS`);
});

test('must-have threshold is 42', () => { assertEqual(MUST_HAVE_THRESHOLD, 42); });
test('nice-to-have threshold is 30', () => { assertEqual(NICE_TO_HAVE_THRESHOLD, 30); });

test('filterAndRank categorizes correctly', () => {
  const skills = [
    { name: 'high', tags: ['a'], score: { total: 50 } },
    { name: 'mid', tags: ['b'], score: { total: 35 } },
    { name: 'low', tags: ['c'], score: { total: 15 } }
  ];
  const result = filterAndRank(skills);
  assert(result.mustHave.some(s => s.name === 'high'), 'high should be must-have');
  assert(result.niceToHave.some(s => s.name === 'mid'), 'mid should be nice-to-have');
});

// ─────────────────────────────────────────
// Scanner Tests
// ─────────────────────────────────────────

console.log('\n  Scanner Tests\n');

const { parseGitHubUrl } = require('../scripts/lib/scanner');

test('parseGitHubUrl extracts owner and repo', () => {
  const { owner, repo } = parseGitHubUrl('https://github.com/user/my-repo');
  assertEqual(owner, 'user');
  assertEqual(repo, 'my-repo');
});

test('parseGitHubUrl handles .git suffix', () => {
  assertEqual(parseGitHubUrl('https://github.com/user/my-repo.git').repo, 'my-repo');
});

test('parseGitHubUrl rejects invalid URLs', () => {
  let threw = false;
  try { parseGitHubUrl('https://gitlab.com/user/repo'); } catch { threw = true; }
  assert(threw, 'Should reject non-GitHub URLs');
});

// ─────────────────────────────────────────
// Renderer Tests
// ─────────────────────────────────────────

console.log('\n  Renderer Tests\n');

const { renderReport } = require('../scripts/lib/renderer');

test('renderReport full generates markdown', () => {
  const report = renderReport('full', {
    repoUrl: 'https://github.com/test/repo',
    scan: { repo: 'repo', files: [], keyFiles: {} },
    stack: { primary_language: 'javascript', frameworks: [], stage: 'build', maturity: 5 },
    gaps: { gaps: [], existing: [] },
    recommendations: { mustHave: [], niceToHave: [], skipped: [] },
    date: '2026-04-07'
  });
  assert(report.includes('Full Analysis Report'), 'Missing header');
  assert(report.includes('Must-have'), 'Missing must-have');
});

test('renderReport quick is concise', () => {
  const report = renderReport('quick', {
    repoUrl: 'https://github.com/test/repo', scan: { repo: 'repo' },
    stack: { primary_language: 'python', frameworks: ['django'], stage: 'ship' },
    recommendations: { mustHave: [], niceToHave: [], skipped: [] }, date: '2026-04-07'
  });
  assert(report.includes('Quick Scan'), 'Missing quick header');
  assert(report.split('\n').filter(l => l.trim()).length < 30, 'Quick report too long');
});

// ─────────────────────────────────────────
// Discovery Tests
// ─────────────────────────────────────────

console.log('\n  Discovery Tests\n');

const { verifyDigest, parseFrontmatter, normalizeSkill, discoverSkills } = require('../scripts/lib/discovery');
const { loadAllSkills } = require('../scripts/lib/engine');

test('verifyDigest validates correct SHA-256', () => {
  const content = 'hello world';
  const hash = require('crypto').createHash('sha256').update(content).digest('hex');
  assert(verifyDigest(content, `sha256:${hash}`), 'Should verify correct digest');
});

test('verifyDigest rejects incorrect SHA-256', () => {
  assert(!verifyDigest('hello world', 'sha256:0000000000000000000000000000000000000000000000000000000000000000'), 'Should reject wrong digest');
});

test('verifyDigest passes when no digest provided', () => {
  assert(verifyDigest('anything', null), 'Should pass with no digest');
  assert(verifyDigest('anything', ''), 'Should pass with empty digest');
});

test('parseFrontmatter extracts YAML fields', () => {
  const content = '---\nname: test-skill\ndescription: A test\nstacks: [typescript, python]\n---\n# Body';
  const fm = parseFrontmatter(content);
  assertEqual(fm.name, 'test-skill');
  assertEqual(fm.description, 'A test');
  assert(Array.isArray(fm.stacks), 'stacks should be array');
  assert(fm.stacks.includes('typescript'), 'stacks should include typescript');
  assert(fm.stacks.includes('python'), 'stacks should include python');
});

test('parseFrontmatter returns empty for no frontmatter', () => {
  const fm = parseFrontmatter('# Just a heading\nNo frontmatter here');
  assert(Object.keys(fm).length === 0, 'Should return empty object');
});

test('normalizeSkill maps fields to internal schema', () => {
  const entry = { name: 'ext-skill', description: 'External skill', content_url: 'https://example.com/skill.md' };
  const fm = { display: 'External Skill', category: 'testing', stacks: ['typescript'], stages: ['build'], complexity: 'beginner', solves: 'Missing tests' };
  const skill = normalizeSkill(entry, fm);
  assertEqual(skill.name, 'ext-skill');
  assertEqual(skill.display, 'External Skill');
  assertEqual(skill.category, 'testing');
  assertEqual(skill.complexity, 'beginner');
  assertEqual(skill.solves, 'Missing tests');
  assert(skill.stacks.includes('typescript'), 'Should have typescript stack');
  assertEqual(skill.source, 'external');
});

test('normalizeSkill uses defaults for missing fields', () => {
  const skill = normalizeSkill({ name: 'minimal', description: 'Minimal skill' }, {});
  assertEqual(skill.category, 'external');
  assert(skill.stacks.includes('all'), 'Default stacks should be [all]');
  assert(skill.stages.includes('build'), 'Default stages should be [build]');
  assertEqual(skill.complexity, 'intermediate');
});

test('discoverSkills returns empty for no endpoints', async () => {
  const skills = await discoverSkills([]);
  assertEqual(skills.length, 0);
});

test('discoverSkills handles unreachable endpoint gracefully', async () => {
  const skills = await discoverSkills(['https://this-domain-does-not-exist-12345.invalid']);
  assertEqual(skills.length, 0);
});

test('loadAllSkills returns local skills when no endpoints configured', async () => {
  const skills = await loadAllSkills([]);
  assert(skills.length >= 70, `Expected >= 70 local skills, got ${skills.length}`);
});

test('loadAllSkills deduplicates by name (local wins)', async () => {
  // With no external endpoints, should return exactly local registry
  const local = loadRegistry();
  const all = await loadAllSkills([]);
  assertEqual(all.length, local.length, 'Should match local count with no endpoints');
});

// ─────────────────────────────────────────
// Hooks Tests
// ─────────────────────────────────────────

console.log('\n  Hook Tests\n');

const { runHook } = require('../scripts/lib/hooks');

test('runHook returns context for missing hook', async () => {
  const ctx = await runHook('nonexistent-hook', { test: true });
  assert(ctx.test === true, 'Context should pass through');
});

// ─────────────────────────────────────────
// Server Tests (URL validation + error handling)
// ─────────────────────────────────────────

console.log('\n  Server Tests\n');

const { validateGitHubUrl } = require('../scripts/server');

test('validateGitHubUrl accepts valid GitHub URL', () => {
  const result = validateGitHubUrl('https://github.com/user/repo');
  assert(result !== null, 'Should return parsed result');
  assertEqual(result.owner, 'user');
  assertEqual(result.repo, 'repo');
});

test('validateGitHubUrl accepts URL with .git suffix', () => {
  const result = validateGitHubUrl('https://github.com/user/repo.git');
  assert(result !== null, 'Should return parsed result');
  assertEqual(result.repo, 'repo');
});

test('validateGitHubUrl rejects non-GitHub URL', () => {
  const result = validateGitHubUrl('https://gitlab.com/user/repo');
  assertEqual(result, null, 'Should reject non-GitHub URL');
});

test('validateGitHubUrl rejects URL missing repo', () => {
  const result = validateGitHubUrl('https://github.com/user');
  assertEqual(result, null, 'Should reject URL with only owner');
});

test('validateGitHubUrl rejects empty input', () => {
  assertEqual(validateGitHubUrl(''), null);
  assertEqual(validateGitHubUrl(null), null);
  assertEqual(validateGitHubUrl(undefined), null);
});

test('validateGitHubUrl rejects non-URL strings', () => {
  assertEqual(validateGitHubUrl('not-a-url'), null);
  assertEqual(validateGitHubUrl('ftp://github.com/user/repo'), null);
});

// ─────────────────────────────────────────
// Results
// ─────────────────────────────────────────

console.log(`\n${'='.repeat(50)}`);
console.log(`  Results: ${passed} passed, ${failed} failed, ${passed + failed} total`);
console.log(`${'='.repeat(50)}\n`);

if (failures.length > 0) {
  console.log('  Failures:');
  for (const f of failures) console.log(`    - ${f.name}: ${f.error}`);
  console.log('');
}

process.exit(failed > 0 ? 1 : 0);
