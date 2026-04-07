---
category: code-quality
description: Linting, formatting, type safety, and code standards
count: 8
---

# Code Quality Skills

- name: linter-setup
  display: Linter Setup
  description: Configure language-appropriate linter with project-specific rules
  category: code-quality
  stacks: [all]
  stages: [setup, build]
  complexity: beginner
  tags: [linting, quality, standards]
  solves: Inconsistent code style causes review friction and bugs
  evidence_signals: [no eslint/ruff/clippy config, inconsistent code style]
  anti_signals: [.eslintrc exists, ruff.toml exists, clippy.toml exists]

- name: formatter-setup
  display: Code Formatter
  description: Configure automatic code formatting (Prettier, Black, rustfmt)
  category: code-quality
  stacks: [all]
  stages: [setup]
  complexity: beginner
  tags: [formatting, automation, standards]
  solves: Formatting debates waste review time
  evidence_signals: [no prettier/black config, inconsistent formatting in files]
  anti_signals: [.prettierrc exists, pyproject.toml has black config, rustfmt.toml exists]

- name: typescript-strict
  display: TypeScript Strict Mode
  description: Enable strict TypeScript compiler options for maximum type safety
  category: code-quality
  stacks: [typescript]
  stages: [setup, build, refactor]
  complexity: intermediate
  tags: [typescript, types, safety]
  solves: Runtime type errors that TypeScript could catch at compile time
  evidence_signals: [tsconfig with strict:false, frequent use of any, type assertions]
  anti_signals: [strict:true in tsconfig, no any usage, proper type definitions]

- name: pre-commit-hooks
  display: Pre-commit Hooks
  description: Run linting and formatting before every commit with husky/pre-commit
  category: code-quality
  stacks: [all]
  stages: [setup, build]
  complexity: beginner
  tags: [git, automation, quality]
  solves: Developers forget to lint/format before committing
  evidence_signals: [linter exists but no pre-commit hook, .husky/ missing]
  anti_signals: [.husky/ directory exists, pre-commit config exists, lint-staged configured]

- name: code-review-checklist
  display: Code Review Standards
  description: Establish review guidelines and automated review assistance
  category: code-quality
  stacks: [all]
  stages: [build, ship]
  complexity: beginner
  tags: [review, process, standards]
  solves: Reviews are inconsistent — some thorough, some rubber-stamped
  evidence_signals: [no CONTRIBUTING.md review section, no PR template, no review guidelines]
  anti_signals: [PR template with checklist, CONTRIBUTING.md with review section]

- name: dead-code-removal
  display: Dead Code Detection
  description: Find and remove unused code, exports, and dependencies
  category: code-quality
  stacks: [typescript, javascript, python]
  stages: [refactor, maintain]
  complexity: intermediate
  tags: [cleanup, maintenance, bundle-size]
  solves: Codebase grows with unused code increasing complexity
  evidence_signals: [large codebase, no unused code detection, many exports]
  anti_signals: [knip/ts-prune configured, regular cleanup PRs visible]

- name: error-handling-patterns
  display: Error Handling Patterns
  description: Implement consistent error handling across the codebase
  category: code-quality
  stacks: [all]
  stages: [build, ship]
  complexity: intermediate
  tags: [errors, reliability, patterns]
  solves: Errors are swallowed, logged inconsistently, or crash the app
  evidence_signals: [catch blocks with console.log only, no error boundary, silent failures]
  anti_signals: [custom error classes, error boundary components, structured error logging]

- name: complexity-monitoring
  display: Complexity Monitoring
  description: Track and limit cyclomatic complexity and function length
  category: code-quality
  stacks: [all]
  stages: [refactor, maintain]
  complexity: intermediate
  tags: [metrics, quality, maintenance]
  solves: Functions grow too complex, becoming unmaintainable
  evidence_signals: [large functions, deep nesting, no complexity rules in linter]
  anti_signals: [max-complexity ESLint rule, SonarQube configured]
