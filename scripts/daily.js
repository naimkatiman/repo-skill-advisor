#!/usr/bin/env node

const args = process.argv.slice(2);
const repoUrl = args[0];

if (!repoUrl) {
  console.error('Usage: node scripts/daily.js <github-repo-url>');
  process.exit(1);
}

console.log(`\n  repo-skill-advisor — Daily Report`);
console.log(`  Date: ${new Date().toISOString().split('T')[0]}`);
console.log(`  Target: ${repoUrl}\n`);
console.log(`  To generate a daily report, use Claude Code with:`);
console.log(`    /daily ${repoUrl}\n`);
