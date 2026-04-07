/**
 * pre-daily.js — Runs before daily report
 * Loads the most recent previous report for delta comparison
 */

const fs = require('fs');
const path = require('path');

const REPORTS_DIR = path.join(__dirname, '..', 'reports');

module.exports = async function preDaily(context) {
  const { repoUrl } = context;

  // Extract repo name
  const repoName = repoUrl.match(/github\.com\/[^/]+\/([^/]+)/)?.[1] || 'unknown';

  // Find most recent report for this repo
  if (fs.existsSync(REPORTS_DIR)) {
    const reports = fs.readdirSync(REPORTS_DIR)
      .filter(f => f.startsWith(repoName) && f.endsWith('.md'))
      .sort()
      .reverse();

    if (reports.length > 0) {
      const lastReport = fs.readFileSync(path.join(REPORTS_DIR, reports[0]), 'utf-8');
      context.previousReport = parseReportRecommendations(lastReport);
      console.log(`  Hook: Loaded previous report: ${reports[0]}`);
    } else {
      console.log('  Hook: No previous report found — first run');
    }
  }

  return context;
};

function parseReportRecommendations(reportText) {
  // Simple extraction of skill names from previous report
  const mustHave = [];
  const niceToHave = [];

  const mustHaveSection = reportText.match(/## 3\. Must-have.*?(?=## 4\.)/s);
  const niceSection = reportText.match(/## 4\. Nice-to-have.*?(?=## 5\.)/s);

  const extractNames = (section) => {
    if (!section) return [];
    const matches = section[0].matchAll(/### (.+?)(?:\s*\(Score:|\n)/g);
    return [...matches].map(m => ({ name: m[1].trim() }));
  };

  return {
    mustHave: extractNames(mustHaveSection),
    niceToHave: extractNames(niceSection)
  };
}
