# Hooks

Lifecycle hooks that run automatically during analysis.

## Available Hooks

| Hook | When | What it does |
|------|------|-------------|
| `pre-analysis.js` | Before any analysis | Validates URL, checks API rate limit, creates reports dir |
| `post-analysis.js` | After any analysis | Saves report to `reports/`, logs duration, optional webhook |
| `pre-daily.js` | Before daily report | Loads most recent previous report for delta comparison |

## How Hooks Work

Each hook exports an async function that receives a `context` object and returns it (optionally modified).

```javascript
module.exports = async function myHook(context) {
  // context.repoUrl — the repo being analyzed
  // context.report — the generated report (post-analysis only)
  // context.recommendations — scored skills (post-analysis only)

  // Do your thing...

  return context;
};
```

## Creating Custom Hooks

1. Create a new `.js` file in this directory
2. Export an async function
3. Reference it in the analysis pipeline

## Configuration

- `GITHUB_TOKEN` — Set for higher API rate limits (pre-analysis checks this)
- `WEBHOOK_URL` — Set to receive post-analysis notifications via webhook
