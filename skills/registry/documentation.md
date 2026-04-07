---
category: documentation
description: Documentation, READMEs, API references, and guides
count: 8
---

# Documentation Skills

- name: readme-enhancement
  display: README Enhancement
  description: Improve README with install instructions, usage, architecture, and badges
  category: documentation
  stacks: [all]
  stages: [setup, build]
  complexity: beginner
  tags: [docs, onboarding, readme]
  solves: New contributors can't understand or run the project
  evidence_signals: [minimal README, no install instructions, no usage examples]
  anti_signals: [comprehensive README with sections, badges, screenshots]

- name: api-documentation
  display: API Documentation
  description: Generate and maintain API docs with OpenAPI/Swagger or similar
  category: documentation
  stacks: [all]
  stages: [build, ship]
  complexity: intermediate
  tags: [docs, api, openapi, swagger]
  solves: API consumers guess at endpoints and parameters
  evidence_signals: [REST endpoints without docs, no openapi.yaml, no swagger setup]
  anti_signals: [openapi.yaml exists, /docs endpoint, swagger-ui configured]

- name: architecture-docs
  display: Architecture Documentation
  description: Document system architecture with diagrams and decision records
  category: documentation
  stacks: [all]
  stages: [build, ship, maintain]
  complexity: intermediate
  tags: [docs, architecture, adr, diagrams]
  solves: New developers don't understand why things are built this way
  evidence_signals: [complex architecture, no docs/ directory, no ADRs, no diagrams]
  anti_signals: [docs/ with architecture files, ADR directory, mermaid diagrams]

- name: contributing-guide
  display: Contributing Guide
  description: Write CONTRIBUTING.md with setup instructions and PR guidelines
  category: documentation
  stacks: [all]
  stages: [build, ship]
  complexity: beginner
  tags: [docs, community, onboarding]
  solves: External contributors don't know how to help
  evidence_signals: [open source repo, no CONTRIBUTING.md, no issue templates]
  anti_signals: [CONTRIBUTING.md exists, issue templates present, PR template exists]

- name: changelog-maintenance
  display: Changelog Maintenance
  description: Maintain a CHANGELOG.md or use automated changelog generation
  category: documentation
  stacks: [all]
  stages: [ship, maintain]
  complexity: beginner
  tags: [docs, releases, changelog]
  solves: Users don't know what changed between versions
  evidence_signals: [releases without notes, no CHANGELOG.md, no conventional commits]
  anti_signals: [CHANGELOG.md exists, release notes on GitHub, conventional commits]

- name: inline-documentation
  display: Inline Code Documentation
  description: Add JSDoc, docstrings, or rustdoc to public APIs and complex logic
  category: documentation
  stacks: [all]
  stages: [build, refactor]
  complexity: beginner
  tags: [docs, code, maintainability]
  solves: Functions do unclear things, forcing readers to trace the code
  evidence_signals: [public functions without docs, complex logic without comments]
  anti_signals: [JSDoc on exports, docstrings on public functions, rustdoc comments]

- name: runbook-creation
  display: Operations Runbook
  description: Document operational procedures for deployment, incidents, and maintenance
  category: documentation
  stacks: [all]
  stages: [ship, maintain]
  complexity: intermediate
  tags: [docs, ops, runbook, incidents]
  solves: Only one person knows how to deploy or fix production issues
  evidence_signals: [production deployment, no runbook, no ops docs]
  anti_signals: [runbook.md exists, ops/ documentation, incident procedures documented]

- name: onboarding-guide
  display: Developer Onboarding Guide
  description: Create a getting-started guide for new team members
  category: documentation
  stacks: [all]
  stages: [build, maintain]
  complexity: beginner
  tags: [docs, onboarding, team]
  solves: New developers take days to set up and understand the codebase
  evidence_signals: [complex setup, multiple services, no onboarding doc]
  anti_signals: [GETTING_STARTED.md, detailed setup in README, devcontainer]
