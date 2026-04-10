/**
 * engine.js — Core scoring and ranking engine
 * Implements the 6-axis scoring system from rules/scoring.md
 */

const fs = require('fs');
const path = require('path');
const { discoverSkills, loadEndpoints } = require('./discovery');

const REGISTRY_DIR = path.join(__dirname, '..', '..', 'skills', 'registry');
const MUST_HAVE_THRESHOLD = 42;
const NICE_TO_HAVE_THRESHOLD = 30;
const MAX_SKILLS = 5;

/**
 * Load all skills from all registry categories
 */
function loadRegistry() {
  const categories = fs.readdirSync(REGISTRY_DIR)
    .filter(f => f.endsWith('.md') && f !== 'README.md');

  const skills = [];
  for (const file of categories) {
    const parsed = parseSkillFile(path.join(REGISTRY_DIR, file));
    skills.push(...parsed);
  }
  return skills;
}

/**
 * Load skills from a specific category
 */
function loadCategory(category) {
  const filePath = path.join(REGISTRY_DIR, `${category}.md`);
  if (!fs.existsSync(filePath)) {
    throw new Error(`Category not found: ${category}`);
  }
  return parseSkillFile(filePath);
}

/**
 * Parse a skill registry markdown file into structured skill objects
 */
function parseSkillFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const skills = [];
  const skillBlocks = content.split(/^- name: /m).slice(1);

  for (const block of skillBlocks) {
    const skill = {};
    const lines = block.split('\n');

    skill.name = lines[0].trim();

    for (const line of lines) {
      const trimmed = line.trim();
      if (trimmed.startsWith('display:')) skill.display = trimmed.replace('display:', '').trim();
      if (trimmed.startsWith('description:')) skill.description = trimmed.replace('description:', '').trim();
      if (trimmed.startsWith('category:')) skill.category = trimmed.replace('category:', '').trim();
      if (trimmed.startsWith('complexity:')) skill.complexity = trimmed.replace('complexity:', '').trim();
      if (trimmed.startsWith('solves:')) skill.solves = trimmed.replace('solves:', '').trim();
      if (trimmed.startsWith('stacks:')) {
        skill.stacks = trimmed.replace('stacks:', '').trim()
          .replace(/[\[\]]/g, '').split(',').map(s => s.trim());
      }
      if (trimmed.startsWith('stages:')) {
        skill.stages = trimmed.replace('stages:', '').trim()
          .replace(/[\[\]]/g, '').split(',').map(s => s.trim());
      }
      if (trimmed.startsWith('tags:')) {
        skill.tags = trimmed.replace('tags:', '').trim()
          .replace(/[\[\]]/g, '').split(',').map(s => s.trim());
      }
      if (trimmed.startsWith('evidence_signals:')) {
        skill.evidenceSignals = trimmed.replace('evidence_signals:', '').trim()
          .replace(/[\[\]]/g, '').split(',').map(s => s.trim());
      }
      if (trimmed.startsWith('anti_signals:')) {
        skill.antiSignals = trimmed.replace('anti_signals:', '').trim()
          .replace(/[\[\]]/g, '').split(',').map(s => s.trim());
      }
    }

    if (skill.name) skills.push(skill);
  }

  return skills;
}

/**
 * Score a skill against scan results, stack, and gaps
 * Returns object with individual axis scores and total
 */
function scoreSkill(skill, scan, stack, gapAnalysis) {
  const scores = {
    directFit: scoreDirectFit(skill, stack),
    usefulness: scoreUsefulness(skill, scan, gapAnalysis),
    timeSaved: scoreTimeSaved(skill, gapAnalysis),
    mistakeReduction: scoreMistakeReduction(skill, gapAnalysis),
    beginnerFriendly: scoreBeginnerFriendly(skill),
    stageFit: scoreStageFit(skill, stack)
  };

  scores.total = Object.values(scores).reduce((sum, v) => sum + v, 0);
  return scores;
}

function scoreDirectFit(skill, stack) {
  let score = 0;

  // Stack match
  if (skill.stacks && skill.stacks.includes('all')) score += 5;
  else if (skill.stacks && skill.stacks.includes(stack.primary_language)) score += 8;
  else if (skill.stacks && skill.stacks.some(s => stack.languages.includes(s))) score += 5;

  // Framework relevance
  if (skill.tags) {
    const frameworkOverlap = skill.tags.filter(t =>
      stack.frameworks.some(f => f.toLowerCase().includes(t.toLowerCase()))
    ).length;
    score += Math.min(frameworkOverlap * 2, 5);
  }

  return Math.min(score, 10);
}

function scoreUsefulness(skill, scan, gapAnalysis) {
  let score = 0;
  const gaps = gapAnalysis.gaps || [];

  // Check if skill addresses a detected gap
  const addressesGap = gaps.some(gap =>
    skill.solves && skill.solves.toLowerCase().includes(gap.capability.toLowerCase())
  );
  if (addressesGap) score += 7;

  // Check evidence signals
  if (skill.evidenceSignals) {
    const signalMatches = skill.evidenceSignals.filter(signal => {
      const lower = signal.toLowerCase();
      if (lower.includes('no test') && !scan.hasTests) return true;
      if (lower.includes('no ci') && !scan.hasCI) return true;
      if (lower.includes('no docker') && !scan.hasDocker) return true;
      if (lower.includes('no lint') && !scan.hasLinter) return true;
      return false;
    }).length;
    score += Math.min(signalMatches * 2, 6);
  }

  // Anti-signal check — reduce score if already covered
  if (skill.antiSignals) {
    const antiMatches = skill.antiSignals.filter(signal => {
      const lower = signal.toLowerCase();
      if (lower.includes('test') && scan.hasTests) return true;
      if (lower.includes('ci') && scan.hasCI) return true;
      if (lower.includes('docker') && scan.hasDocker) return true;
      if (lower.includes('eslint') && scan.hasLinter) return true;
      return false;
    }).length;
    score -= antiMatches * 3;
  }

  return Math.max(0, Math.min(score, 10));
}

function scoreTimeSaved(skill, gapAnalysis) {
  const gaps = gapAnalysis.gaps || [];
  const matchingGap = gaps.find(g =>
    skill.solves && skill.solves.toLowerCase().includes(g.capability.toLowerCase())
  );

  if (!matchingGap) return 2;

  const severityScores = { critical: 9, high: 7, medium: 5, low: 3 };
  return severityScores[matchingGap.severity] || 3;
}

function scoreMistakeReduction(skill, gapAnalysis) {
  const gaps = gapAnalysis.gaps || [];
  const criticalGaps = gaps.filter(g => g.severity === 'critical' || g.severity === 'high');

  const addressesCritical = criticalGaps.some(gap =>
    skill.solves && skill.solves.toLowerCase().includes(gap.capability.toLowerCase())
  );

  if (addressesCritical) return 8;
  if (skill.tags && (skill.tags.includes('security') || skill.tags.includes('testing'))) return 6;
  if (skill.tags && skill.tags.includes('quality')) return 5;
  return 3;
}

function scoreBeginnerFriendly(skill) {
  const complexityScores = { beginner: 9, intermediate: 6, advanced: 3 };
  return complexityScores[skill.complexity] || 5;
}

function scoreStageFit(skill, stack) {
  if (skill.stages && skill.stages.includes(stack.stage)) return 9;
  // Adjacent stages
  const stageOrder = ['idea', 'setup', 'build', 'refactor', 'ship', 'maintain'];
  const stageIdx = stageOrder.indexOf(stack.stage);
  if (skill.stages) {
    const skillIdxes = skill.stages.map(s => stageOrder.indexOf(s));
    const minDist = Math.min(...skillIdxes.map(i => Math.abs(i - stageIdx)));
    if (minDist === 1) return 6;
    if (minDist === 2) return 3;
  }
  return 1;
}

/**
 * Filter and rank scored skills
 * Returns { mustHave: [], niceToHave: [], skipped: [] }
 */
function filterAndRank(scoredSkills, options = {}) {
  const maxSkills = options.maxSkills || MAX_SKILLS;

  // Sort by total score descending
  const sorted = scoredSkills
    .filter(s => s.score && s.score.total > 0)
    .sort((a, b) => b.score.total - a.score.total);

  // Deduplicate — keep only highest scorer per primary tag
  const seen = new Set();
  const deduped = [];
  for (const skill of sorted) {
    const primaryTag = skill.tags ? skill.tags[0] : skill.name;
    if (!seen.has(primaryTag)) {
      seen.add(primaryTag);
      deduped.push(skill);
    }
  }

  const mustHave = [];
  const niceToHave = [];
  const skipped = [];

  for (const skill of deduped) {
    if (mustHave.length + niceToHave.length >= maxSkills) {
      skipped.push(skill);
      continue;
    }

    if (skill.score.total >= MUST_HAVE_THRESHOLD) {
      mustHave.push(skill);
    } else if (skill.score.total >= NICE_TO_HAVE_THRESHOLD) {
      niceToHave.push(skill);
    } else {
      skipped.push(skill);
    }
  }

  return { mustHave, niceToHave, skipped };
}

/**
 * Load all skills: local registry + external discovery endpoints
 * Local skills win on name conflicts (deduplication)
 */
async function loadAllSkills(endpoints) {
  const local = loadRegistry();
  const eps = endpoints || loadEndpoints();
  if (eps.length === 0) return local;

  const external = await discoverSkills(eps);
  if (external.length === 0) return local;

  // Deduplicate: local wins
  const localNames = new Set(local.map(s => s.name));
  const merged = [...local];
  for (const skill of external) {
    if (!localNames.has(skill.name)) {
      merged.push(skill);
    }
  }
  return merged;
}

module.exports = {
  loadRegistry,
  loadAllSkills,
  loadCategory,
  parseSkillFile,
  scoreSkill,
  filterAndRank,
  MUST_HAVE_THRESHOLD,
  NICE_TO_HAVE_THRESHOLD,
  MAX_SKILLS
};
