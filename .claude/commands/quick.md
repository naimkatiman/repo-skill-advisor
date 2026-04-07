---
name: quick
description: Fast 30-second scan, top 3 skills only
arguments:
  - name: repo_url
    description: GitHub repository URL to scan
    required: true
---

Perform a fast skill scan of the GitHub repository at $ARGUMENTS.

This is a speed-optimized analysis:

1. **Quick scan** — Check only: README, package/dependency files, CI config, test setup, and top-level directory structure
2. **Identify stack** — Primary language, main framework, deployment target
3. **Spot top gaps** — Find the 3 most obvious missing capabilities
4. **Match top 3 skills** — From `skills/registry/`, pick the 3 highest-scoring skills using `rules/scoring.md`

Output following `templates/quick-report.md`:
- Stack (one line)
- Stage (one word)
- Top 3 skills (name + one-liner each)
- Next step (one sentence)

Rules:
- Maximum 3 skills
- Each skill gets one line only
- Total output under 20 lines
- No detailed scoring breakdown
- Speed over depth
