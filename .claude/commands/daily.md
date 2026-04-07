---
name: daily
description: Daily delta report — what changed, what to add/remove
arguments:
  - name: repo_url
    description: GitHub repository URL to analyze
    required: true
---

Produce a daily skill delta report for the GitHub repository at $ARGUMENTS.

Follow the same analysis pipeline as /analyze but additionally:

1. **Compare against prior state** — If there's a previous report or known baseline, identify what changed:
   - New files, configs, or capabilities added
   - Dependencies updated or removed
   - CI/CD changes
   - Architecture or deployment changes

2. **Evaluate prior recommendations** — Check if previously recommended skills are:
   - **Still valid** — Gap still exists
   - **Now addressed** — Repo has adopted the capability
   - **No longer relevant** — Context changed

3. **Identify new gaps** — Find newly emerging gaps not in previous reports

4. **Generate delta report** — Output following `templates/daily-report.md` with the "Changes since last report" section filled in:
   - New today
   - Still valid
   - Remove
   - Watch later

If nothing important changed, say exactly: "No new skill worth adding today."

Rules:
- Only report meaningful changes
- Same scoring and threshold rules as /analyze
- Maximum 5 skills total
- Be direct, no filler
