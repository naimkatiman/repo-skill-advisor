/**
 * hooks.js — Lifecycle hook runner
 * Executes pre/post hooks for analysis pipeline
 */

const fs = require('fs');
const path = require('path');

const HOOKS_DIR = path.join(__dirname, '..', '..', 'hooks');
const REPORTS_DIR = path.join(__dirname, '..', '..', 'reports');

/**
 * Run a named hook if it exists
 * @param {string} hookName - Hook name (e.g., 'pre-analysis', 'post-analysis', 'pre-daily')
 * @param {object} context - Data passed to the hook
 * @returns {object} Modified context or original context
 */
async function runHook(hookName, context = {}) {
  const hookPath = path.join(HOOKS_DIR, `${hookName}.js`);

  if (!fs.existsSync(hookPath)) {
    return context;
  }

  try {
    const hook = require(hookPath);
    if (typeof hook === 'function') {
      return await hook(context);
    }
    if (typeof hook.run === 'function') {
      return await hook.run(context);
    }
    return context;
  } catch (err) {
    console.warn(`  Hook '${hookName}' failed: ${err.message}`);
    return context;
  }
}

module.exports = { runHook, HOOKS_DIR, REPORTS_DIR };
