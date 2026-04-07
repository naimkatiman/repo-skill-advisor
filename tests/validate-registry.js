#!/usr/bin/env node

/**
 * validate-registry.js — Validates all skill registry entries for schema compliance
 */

const { loadRegistry } = require('../scripts/lib/engine');

const REQUIRED_FIELDS = ['name', 'display', 'description', 'category', 'complexity', 'solves'];
const VALID_COMPLEXITY = ['beginner', 'intermediate', 'advanced'];
const VALID_STAGES = ['idea', 'setup', 'build', 'refactor', 'ship', 'maintain'];
const VALID_CATEGORIES = ['testing', 'ci-cd', 'code-quality', 'documentation', 'security', 'deployment', 'monitoring', 'architecture', 'developer-experience', 'data'];

let errors = 0;

console.log('\n  Validating skill registry...\n');

const skills = loadRegistry();
console.log(`  Found ${skills.length} skills across ${VALID_CATEGORIES.length} categories\n`);

for (const skill of skills) {
  for (const field of REQUIRED_FIELDS) {
    if (!skill[field]) { console.log(`  ERROR  ${skill.name || 'unknown'}: missing '${field}'`); errors++; }
  }
  if (skill.complexity && !VALID_COMPLEXITY.includes(skill.complexity)) { console.log(`  ERROR  ${skill.name}: invalid complexity '${skill.complexity}'`); errors++; }
  if (skill.category && !VALID_CATEGORIES.includes(skill.category)) { console.log(`  ERROR  ${skill.name}: invalid category '${skill.category}'`); errors++; }
  if (skill.stages) for (const s of skill.stages) { if (!VALID_STAGES.includes(s)) { console.log(`  ERROR  ${skill.name}: invalid stage '${s}'`); errors++; } }
  if (!Array.isArray(skill.stacks) || skill.stacks.length === 0) { console.log(`  ERROR  ${skill.name}: stacks must be non-empty array`); errors++; }
}

const names = skills.map(s => s.name);
const dupes = names.filter((n, i) => names.indexOf(n) !== i);
if (dupes.length > 0) { console.log(`  ERROR  Duplicates: ${dupes.join(', ')}`); errors++; }

console.log(`\n  ${'='.repeat(40)}`);
console.log(errors === 0 ? `  Registry valid: ${skills.length} skills, 0 errors` : `  Registry invalid: ${errors} errors`);
console.log(`  ${'='.repeat(40)}\n`);

process.exit(errors > 0 ? 1 : 0);
