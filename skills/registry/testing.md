---
category: testing
description: Test strategies, frameworks, and coverage tools
count: 8
---

# Testing Skills

- name: unit-testing-setup
  display: Unit Testing Setup
  description: Configure and write unit tests for core business logic
  category: testing
  stacks: [all]
  stages: [setup, build]
  complexity: beginner
  tags: [testing, quality, foundation]
  solves: No tests exist — bugs ship undetected
  evidence_signals: [no test files, no test scripts in package.json, no test config]
  anti_signals: [jest.config exists, pytest.ini exists, test/ directory with files]

- name: integration-testing
  display: Integration Testing
  description: Test interactions between components, APIs, and databases
  category: testing
  stacks: [all]
  stages: [build, ship]
  complexity: intermediate
  tags: [testing, api, database]
  solves: Units pass but features break when combined
  evidence_signals: [API routes without tests, database queries without tests, multiple services]
  anti_signals: [integration test files exist, test database config present]

- name: e2e-testing
  display: End-to-End Testing
  description: Browser-based testing for critical user flows
  category: testing
  stacks: [typescript, javascript]
  stages: [build, ship]
  complexity: intermediate
  tags: [testing, browser, playwright, cypress]
  solves: UI works in dev but breaks in production
  evidence_signals: [web app with forms/flows, no playwright/cypress config, UI components]
  anti_signals: [playwright.config exists, cypress.json exists, e2e/ directory]

- name: test-coverage
  display: Test Coverage Tracking
  description: Measure and enforce minimum test coverage thresholds
  category: testing
  stacks: [all]
  stages: [build, ship]
  complexity: beginner
  tags: [testing, metrics, ci]
  solves: Tests exist but coverage is unknown or declining
  evidence_signals: [tests exist but no coverage config, no coverage badge, no threshold enforcement]
  anti_signals: [coverageThreshold in config, coverage badge in README, codecov integration]

- name: snapshot-testing
  display: Snapshot Testing
  description: Detect unintended UI or output changes with snapshot comparisons
  category: testing
  stacks: [typescript, javascript]
  stages: [build]
  complexity: beginner
  tags: [testing, ui, regression]
  solves: UI changes ship without review
  evidence_signals: [React components without snapshot tests, frequent UI changes]
  anti_signals: [__snapshots__ directories exist, visual regression tool configured]

- name: api-contract-testing
  display: API Contract Testing
  description: Validate API request/response schemas against specifications
  category: testing
  stacks: [all]
  stages: [build, ship]
  complexity: intermediate
  tags: [testing, api, schema]
  solves: API changes break consumers without warning
  evidence_signals: [REST/GraphQL endpoints, no OpenAPI spec, multiple API consumers]
  anti_signals: [openapi.yaml exists, schema validation middleware, contract test files]

- name: load-testing
  display: Load Testing
  description: Verify system performance under expected and peak traffic
  category: testing
  stacks: [all]
  stages: [ship, maintain]
  complexity: advanced
  tags: [testing, performance, k6, artillery]
  solves: System handles dev traffic but crashes under real load
  evidence_signals: [production deployment, scaling config, no load test files]
  anti_signals: [k6 scripts, artillery config, load test results]

- name: mutation-testing
  display: Mutation Testing
  description: Verify test quality by introducing code mutations
  category: testing
  stacks: [typescript, javascript, python]
  stages: [refactor, maintain]
  complexity: advanced
  tags: [testing, quality, stryker]
  solves: Tests pass but don't actually catch bugs
  evidence_signals: [high test count but low confidence, no mutation testing config]
  anti_signals: [stryker.conf exists, mutmut config, mutation score tracked]
