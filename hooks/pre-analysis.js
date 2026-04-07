/**
 * pre-analysis.js — Runs before every analysis
 * Validates input, checks rate limits, ensures output directory exists
 */

const fs = require('fs');
const path = require('path');

const REPORTS_DIR = path.join(__dirname, '..', 'reports');

module.exports = async function preAnalysis(context) {
  const { repoUrl } = context;

  // Validate URL format
  if (!repoUrl || !repoUrl.match(/github\.com\/[^/]+\/[^/]+/)) {
    throw new Error(`Invalid GitHub URL: ${repoUrl}`);
  }

  // Ensure reports directory exists
  if (!fs.existsSync(REPORTS_DIR)) {
    fs.mkdirSync(REPORTS_DIR, { recursive: true });
  }

  // Check GitHub API rate limit if token is set
  if (process.env.GITHUB_TOKEN) {
    try {
      const res = await fetch('https://api.github.com/rate_limit', {
        headers: { Authorization: `token ${process.env.GITHUB_TOKEN}` }
      });
      const data = await res.json();
      const remaining = data?.rate?.remaining || 0;
      if (remaining < 10) {
        console.warn(`  Warning: GitHub API rate limit low (${remaining} remaining)`);
      }
    } catch { /* non-critical */ }
  }

  // Log start
  context.startTime = Date.now();
  console.log(`  Hook: pre-analysis validated ${repoUrl}`);

  return context;
};
