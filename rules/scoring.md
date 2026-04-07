---
name: scoring-rules
version: "1.0"
description: Scoring framework for skill recommendation ranking
---

# Scoring Rules

Every candidate skill is scored on 6 axes, each 0-10.

## Axes

| Axis | Weight | Description |
|------|--------|-------------|
| Direct Fit | 1x | How closely does this skill match the repo's actual stack, architecture, and patterns? |
| Immediate Usefulness | 1x | Can the user apply this skill today without major setup or prerequisites? |
| Time Saved | 1x | How much time does this skill save compared to doing it manually or without it? |
| Mistake Reduction | 1x | Does this skill prevent common errors, bugs, or bad practices in this repo's context? |
| Beginner-Friendliness | 1x | Can a beginner or non-technical user understand and apply this skill? |
| Stage Fit | 1x | Does this skill match the repo's current lifecycle stage? |

## Lifecycle Stages

| Stage | Description | Typical Needs |
|-------|-------------|---------------|
| idea | Concept, no code | Scaffolding, planning, architecture |
| setup | Initial project structure | Build tools, linting, CI, testing foundation |
| build | Active development | Testing, debugging, code quality, documentation |
| refactor | Restructuring existing code | Architecture, tech debt, performance |
| ship | Preparing for production | Deployment, monitoring, security, reliability |
| maintain | Live product | Observability, incident response, upgrades |

## Thresholds

- **Must-have**: Total score >= 42/60 (70%+)
- **Nice-to-have**: Total score >= 30/60 (50%+)
- **Skip**: Total score < 30/60

## Rules

1. Never recommend more than 5 skills total
2. If fewer than 5 qualify, return fewer — never pad
3. A skill must have repo-specific evidence to qualify
4. Two skills solving the same problem: keep only the better fit
5. Popular but irrelevant skills score 0 on Direct Fit and are auto-skipped
6. Score honestly — a 10 means "perfect fit, use it today"
