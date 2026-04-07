---
name: recommend
description: Browse skill registry by category
arguments:
  - name: category
    description: "Skill category to browse (testing, ci-cd, code-quality, documentation, security, deployment, monitoring, architecture, developer-experience, data)"
    required: true
---

Browse the skill registry for the category: $ARGUMENTS

Read the skill registry file at `skills/registry/$ARGUMENTS.md` and present all skills in that category.

For each skill, show:
- **Name** and display name
- **Description** (one line)
- **Complexity**: beginner / intermediate / advanced
- **Best for stages**: which lifecycle stages benefit most
- **Stacks**: which tech stacks this applies to
- **Problem it solves**: the core problem
- **Signals it's needed**: how to tell if a repo needs this
- **Signals it's NOT needed**: how to tell if a repo already has this covered

Available categories:
- `testing` — Test strategies, frameworks, coverage
- `ci-cd` — Continuous integration and deployment
- `code-quality` — Linting, formatting, type safety
- `documentation` — Docs, READMEs, API references
- `security` — Auth, scanning, secrets, headers
- `deployment` — Containers, PaaS, serverless
- `monitoring` — Observability, logging, alerting
- `architecture` — Design patterns, ADRs, system design
- `developer-experience` — DX tooling, debugging, automation
- `data` — Database, migrations, caching, queries

If the category doesn't match any registry file, list the available categories.
