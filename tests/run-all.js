#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`  PASS  ${name}`);
    passed++;
  } catch (err) {
    console.log(`  FAIL  ${name}: ${err.message}`);
    failed++;
  }
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

console.log('\n  repo-skill-advisor test suite\n');

// --- Registry Tests ---
console.log('  Registry Validation');
console.log('  -------------------');

const registryDir = path.join(__dirname, '..', 'skills', 'registry');

test('Registry directory exists', () => {
  assert(fs.existsSync(registryDir), 'skills/registry/ not found');
});

test('Registry README exists', () => {
  assert(fs.existsSync(path.join(registryDir, 'README.md')), 'README.md not found');
});

const expectedCategories = [
  'testing', 'ci-cd', 'code-quality', 'documentation', 'security',
  'deployment', 'monitoring', 'architecture', 'developer-experience', 'data'
];

test('All 10 categories present', () => {
  const files = fs.readdirSync(registryDir).filter(f => f.endsWith('.md') && f !== 'README.md');
  const slugs = files.map(f => f.replace('.md', ''));
  for (const cat of expectedCategories) {
    assert(slugs.includes(cat), `Missing category: ${cat}`);
  }
});

test('Each category has YAML frontmatter', () => {
  for (const cat of expectedCategories) {
    const content = fs.readFileSync(path.join(registryDir, `${cat}.md`), 'utf-8');
    assert(content.startsWith('---'), `${cat}.md missing frontmatter`);
    assert(content.includes('category:'), `${cat}.md missing category field`);
    assert(content.includes('count:'), `${cat}.md missing count field`);
  }
});

test('Each category has 8 skills', () => {
  for (const cat of expectedCategories) {
    const content = fs.readFileSync(path.join(registryDir, `${cat}.md`), 'utf-8');
    const skillCount = (content.match(/^- name:/gm) || []).length;
    assert(skillCount === 8, `${cat}.md has ${skillCount} skills, expected 8`);
  }
});

test('Total skill count is 80', () => {
  let total = 0;
  for (const cat of expectedCategories) {
    const content = fs.readFileSync(path.join(registryDir, `${cat}.md`), 'utf-8');
    total += (content.match(/^- name:/gm) || []).length;
  }
  assert(total === 80, `Total skills: ${total}, expected 80`);
});

// --- Agent Tests ---
console.log('\n  Agent Validation');
console.log('  ----------------');

const agentsDir = path.join(__dirname, '..', 'agents');
const expectedAgents = [
  'repo-scanner', 'stack-detector', 'gap-analyzer', 'skill-matcher',
  'report-generator', 'language-analyzer', 'config-analyzer'
];

test('Agents directory exists', () => {
  assert(fs.existsSync(agentsDir), 'agents/ not found');
});

test('All 7 agents present', () => {
  const files = fs.readdirSync(agentsDir).filter(f => f.endsWith('.md'));
  const slugs = files.map(f => f.replace('.md', ''));
  for (const agent of expectedAgents) {
    assert(slugs.includes(agent), `Missing agent: ${agent}`);
  }
});

test('Each agent has YAML frontmatter with required fields', () => {
  for (const agent of expectedAgents) {
    const content = fs.readFileSync(path.join(agentsDir, `${agent}.md`), 'utf-8');
    assert(content.startsWith('---'), `${agent}.md missing frontmatter`);
    assert(content.includes('name:'), `${agent}.md missing name field`);
    assert(content.includes('description:'), `${agent}.md missing description field`);
    assert(content.includes('role:'), `${agent}.md missing role field`);
  }
});

// --- Rules Tests ---
console.log('\n  Rules Validation');
console.log('  ----------------');

const rulesDir = path.join(__dirname, '..', 'rules');

test('Scoring rules exist', () => {
  assert(fs.existsSync(path.join(rulesDir, 'scoring.md')), 'scoring.md not found');
});

test('Scoring rules define 6 axes', () => {
  const content = fs.readFileSync(path.join(rulesDir, 'scoring.md'), 'utf-8');
  const axes = ['Direct Fit', 'Immediate Usefulness', 'Time Saved', 'Mistake Reduction', 'Beginner-Friendliness', 'Stage Fit'];
  for (const axis of axes) {
    assert(content.includes(axis), `Missing scoring axis: ${axis}`);
  }
});

test('Scoring rules define thresholds', () => {
  const content = fs.readFileSync(path.join(rulesDir, 'scoring.md'), 'utf-8');
  assert(content.includes('42'), 'Missing must-have threshold (42)');
  assert(content.includes('30'), 'Missing nice-to-have threshold (30)');
});

test('Output format rules exist', () => {
  assert(fs.existsSync(path.join(rulesDir, 'output-format.md')), 'output-format.md not found');
});

test('Analysis standards exist', () => {
  assert(fs.existsSync(path.join(rulesDir, 'analysis-standards.md')), 'analysis-standards.md not found');
});

// --- Template Tests ---
console.log('\n  Template Validation');
console.log('  -------------------');

const templatesDir = path.join(__dirname, '..', 'templates');
const expectedTemplates = ['full-report', 'daily-report', 'quick-report'];

test('All 3 templates present', () => {
  for (const tmpl of expectedTemplates) {
    assert(fs.existsSync(path.join(templatesDir, `${tmpl}.md`)), `Missing template: ${tmpl}.md`);
  }
});

test('Templates have YAML frontmatter', () => {
  for (const tmpl of expectedTemplates) {
    const content = fs.readFileSync(path.join(templatesDir, `${tmpl}.md`), 'utf-8');
    assert(content.startsWith('---'), `${tmpl}.md missing frontmatter`);
    assert(content.includes('name:'), `${tmpl}.md missing name field`);
  }
});

// --- Command Tests ---
console.log('\n  Command Validation');
console.log('  ------------------');

const commandsDir = path.join(__dirname, '..', '.claude', 'commands');
const expectedCommands = ['analyze', 'daily', 'quick', 'compare', 'recommend'];

test('All 5 slash commands present', () => {
  for (const cmd of expectedCommands) {
    assert(fs.existsSync(path.join(commandsDir, `${cmd}.md`)), `Missing command: ${cmd}.md`);
  }
});

// --- Summary ---
console.log(`\n  Results: ${passed} passed, ${failed} failed, ${passed + failed} total\n`);
process.exit(failed > 0 ? 1 : 0);
