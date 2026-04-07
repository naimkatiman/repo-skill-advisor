---
category: architecture
description: Design patterns, decision records, and system design
count: 8
---

# Architecture Skills

- name: adr-process
  display: Architecture Decision Records
  description: Document key architecture decisions with context and consequences
  category: architecture
  stacks: [all]
  stages: [build, ship, maintain]
  complexity: beginner
  tags: [architecture, documentation, decisions]
  solves: Nobody knows why architectural choices were made
  evidence_signals: [complex architecture, no ADRs, no decision docs, multiple contributors]
  anti_signals: [docs/adr/ directory, decision-log.md, ADR files present]

- name: api-design
  display: API Design Standards
  description: Establish consistent API conventions (REST, GraphQL, naming, versioning)
  category: architecture
  stacks: [all]
  stages: [build]
  complexity: intermediate
  tags: [architecture, api, design, standards]
  solves: Inconsistent API patterns across endpoints
  evidence_signals: [multiple API endpoints, inconsistent naming, no API guidelines]
  anti_signals: [API style guide, consistent patterns, versioning scheme]

- name: database-design
  display: Database Schema Design
  description: Design normalized schemas with proper indexing and migration strategy
  category: architecture
  stacks: [all]
  stages: [build]
  complexity: intermediate
  tags: [architecture, database, schema, migrations]
  solves: Ad-hoc schema changes, missing indexes, no migration strategy
  evidence_signals: [database without migrations, no schema docs, ad-hoc table changes]
  anti_signals: [migrations directory, schema documentation, proper indexing]

- name: modular-architecture
  display: Modular Architecture
  description: Organize code into clear modules with well-defined boundaries
  category: architecture
  stacks: [all]
  stages: [build, refactor]
  complexity: intermediate
  tags: [architecture, modules, organization]
  solves: Everything is in one big folder, imports cross boundaries freely
  evidence_signals: [flat structure, circular imports, no clear module boundaries]
  anti_signals: [packages/ or modules/ directory, clear layer separation]

- name: event-driven-architecture
  display: Event-Driven Architecture
  description: Decouple services with event buses, queues, or pub/sub
  category: architecture
  stacks: [all]
  stages: [refactor, maintain]
  complexity: advanced
  tags: [architecture, events, messaging, async]
  solves: Services tightly coupled, synchronous chains cause cascading failures
  evidence_signals: [multiple services, synchronous inter-service calls, tight coupling]
  anti_signals: [message queue configured, event bus, pub/sub patterns]

- name: caching-strategy
  display: Caching Strategy
  description: Implement appropriate caching layers (CDN, app, database)
  category: architecture
  stacks: [all]
  stages: [ship, maintain]
  complexity: intermediate
  tags: [architecture, performance, caching, redis]
  solves: Repeated expensive queries or computations
  evidence_signals: [slow endpoints, no caching, no Redis/Memcached, repeated DB queries]
  anti_signals: [Redis configured, cache headers, memoization, query caching]

- name: feature-flags
  display: Feature Flags
  description: Control feature rollout with runtime feature flags
  category: architecture
  stacks: [all]
  stages: [ship, maintain]
  complexity: intermediate
  tags: [architecture, deployment, feature-flags]
  solves: Features are all-or-nothing, risky big-bang releases
  evidence_signals: [production app, no feature flag system, risky releases]
  anti_signals: [feature flag service configured, LaunchDarkly/Unleash/Flagsmith]

- name: monorepo-structure
  display: Monorepo Organization
  description: Structure a monorepo with workspaces, shared packages, and build orchestration
  category: architecture
  stacks: [all]
  stages: [setup, refactor]
  complexity: intermediate
  tags: [architecture, monorepo, workspaces]
  solves: Multi-package project with poor code sharing and coordination
  evidence_signals: [multiple related packages, code duplication, no workspace config]
  anti_signals: [workspaces configured, turborepo/nx, shared packages]
