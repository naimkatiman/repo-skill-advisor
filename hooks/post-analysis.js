/**
 * post-analysis.js — Runs after every analysis
 * Saves report, logs duration, optionally posts to webhook
 */

const fs = require('fs');
const path = require('path');

const REPORTS_DIR = path.join(__dirname, '..', 'reports');

module.exports = async function postAnalysis(context) {
  const { repoUrl, report, recommendations, startTime } = context;

  // Ensure reports directory exists
  if (!fs.existsSync(REPORTS_DIR)) {
    fs.mkdirSync(REPORTS_DIR, { recursive: true });
  }

  // Save report with timestamped filename
  if (report) {
    const repoName = repoUrl.match(/github\.com\/[^/]+\/([^/]+)/)?.[1] || 'unknown';
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').split('T')[0];
    const filename = `${repoName}-${timestamp}.md`;
    const filepath = path.join(REPORTS_DIR, filename);

    fs.writeFileSync(filepath, report, 'utf-8');
    console.log(`  Hook: Report saved to reports/${filename}`);
  }

  // Log duration
  if (startTime) {
    const duration = ((Date.now() - startTime) / 1000).toFixed(1);
    console.log(`  Hook: Analysis completed in ${duration}s`);
  }

  // Summary stats
  if (recommendations) {
    const total = (recommendations.mustHave?.length || 0) + (recommendations.niceToHave?.length || 0);
    console.log(`  Hook: ${total} skills recommended (${recommendations.mustHave?.length || 0} must-have, ${recommendations.niceToHave?.length || 0} nice-to-have)`);
  }

  // Optional webhook notification
  if (process.env.WEBHOOK_URL && report) {
    try {
      await fetch(process.env.WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ repo: repoUrl, report: report.substring(0, 2000), timestamp: new Date().toISOString() })
      });
      console.log('  Hook: Webhook notification sent');
    } catch { /* non-critical */ }
  }

  return context;
};
