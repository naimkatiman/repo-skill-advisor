#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const repoUrl = args[0];

if (!repoUrl) {
  console.error('Usage: node scripts/analyze.js <github-repo-url>');
  console.error('Example: node scripts/analyze.js https://github.com/user/repo');
  process.exit(1);
}

// Validate URL
const githubRegex = /^https?:\/\/github\.com\/[\w.-]+\/[\w.-]+\/?$/;
if (!githubRegex.test(repoUrl)) {
  console.error('Error: Invalid GitHub repository URL');
  console.error('Expected format: https://github.com/owner/repo');
  process.exit(1);
}

// Load registry
const registryDir = path.join(__dirname, '..', 'skills', 'registry');
const categories = fs.readdirSync(registryDir)
  .filter(f => f.endsWith('.md') && f !== 'README.md');

console.log(`\n  repo-skill-advisor v1.0.0`);
console.log(`  Analyzing: ${repoUrl}\n`);
console.log(`  Registry: ${categories.length} categories loaded`);
console.log(`  Agents: 7 agents ready`);
console.log(`  Scoring: 6-axis system (threshold: 42/60 must-have, 30/60 nice-to-have)\n`);
console.log(`  To run a full analysis, use Claude Code with:`);
console.log(`    /analyze ${repoUrl}\n`);
