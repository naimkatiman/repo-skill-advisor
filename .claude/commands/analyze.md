---
name: analyze
description: Full repo analysis with skill recommendations
arguments:
  - name: repo_url
    description: GitHub repository URL to analyze
    required: true
---

Perform a full skill analysis of the GitHub repository at $ARGUMENTS.

Follow these steps exactly:

1. **Scan** — Use web tools to inspect the repo at $ARGUMENTS. Read the README, directory structure, package files, CI configs, test setup, Docker files, deployment configs, and developer tooling.

2. **Detect stack** — From the scan results, identify:
   - Primary and secondary languages
   - Frameworks and libraries
   - Build tools and package managers
   - Database and infrastructure
   - Deployment targets
   - Project maturity and lifecycle stage (idea/setup/build/refactor/ship/maintain)

3. **Analyze gaps** — Compare the detected stack against best-practice baselines from `rules/analysis-standards.md`. Identify what's missing, what's weak, and what's already covered.

4. **Match skills** — Score candidate skills from `skills/registry/` against the detected gaps using the 6-axis scoring system in `rules/scoring.md`:
   - Direct Fit (0-10)
   - Immediate Usefulness (0-10)
   - Time Saved (0-10)
   - Mistake Reduction (0-10)
   - Beginner-Friendliness (0-10)
   - Stage Fit (0-10)

5. **Rank and filter** — Apply thresholds:
   - >= 42/60: Must-have
   - >= 30/60: Nice-to-have
   - < 30: Skip
   - Maximum 5 skills total
   - Deduplicate: if two skills solve the same gap, keep only the higher scorer

6. **Generate report** — Output following the template in `templates/full-report.md`. Every recommendation must cite specific repo evidence.

Rules:
- Never recommend more than 5 skills
- Never pad the list
- Never recommend without repo evidence
- Be direct, opinionated, concise
