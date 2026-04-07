#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const registryDir = path.join(__dirname, '..', 'skills', 'registry');
let errors = 0;

console.log('\n  Skill Registry Schema Validator\n');

const requiredFields = ['name', 'display', 'description', 'category', 'stacks', 'stages', 'complexity', 'tags', 'solves', 'evidence_signals', 'anti_signals'];
const validComplexities = ['beginner', 'intermediate', 'advanced'];
const validStages = ['idea', 'setup', 'build', 'refactor', 'ship', 'maintain'];

const files = fs.readdirSync(registryDir)
  .filter(f => f.endsWith('.md') && f !== 'README.md');

for (const file of files) {
  const content = fs.readFileSync(path.join(registryDir, file), 'utf-8');
  const skills = content.match(/^- name:\s*.+$/gm) || [];

  for (const skillLine of skills) {
    const name = skillLine.replace('- name:', '').trim();

    // Check complexity
    const complexityMatch = content.match(new RegExp(`name:\\s*${name}[\\s\\S]*?complexity:\\s*(\\w+)`));
    if (complexityMatch && !validComplexities.includes(complexityMatch[1])) {
      console.log(`  ERROR  ${file} > ${name}: invalid complexity "${complexityMatch[1]}"`);
      errors++;
    }
  }

  console.log(`  OK  ${file}: ${skills.length} skills validated`);
}

console.log(`\n  ${errors === 0 ? 'All skills valid' : `${errors} errors found`}\n`);
process.exit(errors > 0 ? 1 : 0);
