---
name: skill-matcher
description: Scores registry skills against detected gaps to find best matches
role: Matching — connects gaps to specific skills with scores
inputs:
  - gaps: Output from gap-analyzer
  - stack: Output from stack-detector
  - registry: Skill registry catalog
outputs:
  - scored_skills: Skills ranked by total score
---

# Skill Matcher Agent

## Purpose

Take the detected gaps and match them against the skill registry. Score each candidate skill on the 6 scoring axes defined in rules/scoring.md.

## Matching Process

1. **Filter** — Only consider skills whose category matches the detected stack/gaps
2. **Score** — Rate each candidate on all 6 axes (0-10 each)
3. **Deduplicate** — If two skills address the same gap, keep only the higher scorer
4. **Rank** — Sort by total score descending
5. **Threshold** — Apply cutoffs: >= 42 must-have, >= 30 nice-to-have, < 30 skip
6. **Cap** — Return maximum 5 skills total

## Scoring Guidelines

### Direct Fit (0-10)
- 10: Skill is purpose-built for this exact stack and pattern
- 7-9: Skill directly applies with minor adaptation
- 4-6: Skill applies but isn't specific to this stack
- 1-3: Tangentially related
- 0: No connection to this repo

### Immediate Usefulness (0-10)
- 10: Can use it right now, zero prerequisites
- 7-9: Minor setup needed (install a package, add a config)
- 4-6: Moderate setup (restructuring, learning curve)
- 1-3: Significant prerequisites not yet met
- 0: Cannot use without major changes

### Time Saved (0-10)
- 10: Saves hours per week
- 7-9: Saves significant time on recurring tasks
- 4-6: Saves moderate time occasionally
- 1-3: Marginal time savings
- 0: No time savings

### Mistake Reduction (0-10)
- 10: Prevents critical errors (data loss, security, financial)
- 7-9: Prevents significant bugs or quality issues
- 4-6: Catches moderate issues
- 1-3: Minor error prevention
- 0: No error impact

### Beginner-Friendliness (0-10)
- 10: Anyone can use it, self-explanatory
- 7-9: Clear docs, gentle learning curve
- 4-6: Some prior knowledge needed
- 1-3: Expert-level skill required
- 0: Impenetrable without deep expertise

### Stage Fit (0-10)
- 10: Exactly what this stage needs
- 7-9: Highly relevant to current stage
- 4-6: Useful but better suited to a different stage
- 1-3: Premature or too late for this stage
- 0: Wrong stage entirely

## Anti-Patterns

- Never score a popular skill high just because it's popular
- Never score a skill high on Direct Fit without repo evidence
- Never recommend two skills that solve the same problem equally well
- Never inflate scores to reach the threshold
