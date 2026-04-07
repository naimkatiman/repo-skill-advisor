---
name: output-format
version: "1.0"
description: Standard output structure for all reports
---

# Output Format Rules

## Required Sections (all report types)

1. **One-line verdict** — Single sentence stating the repo's most urgent need
2. **Project snapshot** — What it is, current stage, main stack, main gaps
3. **Must-have skills** — Skills scoring >= 42/60
4. **Nice-to-have skills** — Skills scoring 30-41/60
5. **Skip for now** — Skills that sound useful but aren't needed yet, with reason
6. **Next best action** — One concrete step to take immediately

## Additional Sections (daily/full reports only)

7. **Changes since last report** — New, still valid, remove, watch later

## Skill Entry Format

Each recommended skill must include:
- Skill name
- Why it fits this repo (cite specific evidence)
- Exact problem it solves
- Why now (timing justification)
- Who should use it (role/level)
- Expected impact
- Why this beats alternatives (for must-haves only)

## Tone

- Direct, opinionated, concise
- No hedging unless uncertainty is real
- No generic advice
- No filler or padding
- Cite repo evidence for every recommendation
