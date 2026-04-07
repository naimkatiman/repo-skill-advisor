---
category: developer-experience
description: DX tooling, debugging, automation, and productivity
count: 8
---

# Developer Experience Skills

- name: dev-environment-setup
  display: Dev Environment Setup
  description: One-command development environment with Docker or devcontainers
  category: developer-experience
  stacks: [all]
  stages: [setup]
  complexity: beginner
  tags: [dx, development, environment]
  solves: New developers spend hours setting up the project
  evidence_signals: [complex setup, multiple dependencies, no dev container, no docker-compose dev]
  anti_signals: [devcontainer.json, docker-compose.dev.yml, one-command setup documented]

- name: hot-reload
  display: Hot Reload Configuration
  description: Set up fast development feedback with hot module replacement
  category: developer-experience
  stacks: [typescript, javascript, python]
  stages: [setup]
  complexity: beginner
  tags: [dx, development, hmr]
  solves: Manual restart after every code change
  evidence_signals: [no hot reload config, manual restart instructions]
  anti_signals: [HMR configured, nodemon/watchexec, fast refresh enabled]

- name: debug-configuration
  display: Debug Configuration
  description: Set up debugger configurations for VS Code or JetBrains IDEs
  category: developer-experience
  stacks: [all]
  stages: [setup, build]
  complexity: beginner
  tags: [dx, debugging, ide]
  solves: Debugging with console.log instead of breakpoints
  evidence_signals: [no .vscode/launch.json, no debug scripts, console.log debugging]
  anti_signals: [.vscode/launch.json exists, debug scripts in package.json]

- name: cli-tooling
  display: CLI Development Tools
  description: Build project-specific CLI commands for common tasks
  category: developer-experience
  stacks: [all]
  stages: [build]
  complexity: intermediate
  tags: [dx, cli, automation, scripts]
  solves: Repeating multi-step manual processes
  evidence_signals: [complex manual processes, no helper scripts, repetitive tasks]
  anti_signals: [Makefile with targets, npm scripts for common tasks, custom CLI]

- name: git-hooks
  display: Git Hooks Automation
  description: Automate checks on commit, push, and PR with git hooks
  category: developer-experience
  stacks: [all]
  stages: [setup, build]
  complexity: beginner
  tags: [dx, git, automation]
  solves: Bad commits reach remote before being caught by CI
  evidence_signals: [no .husky directory, no pre-commit config, CI catches what hooks should]
  anti_signals: [.husky configured, pre-commit hooks, commitlint setup]

- name: task-runner
  display: Task Runner Setup
  description: Configure Makefile, Just, or npm scripts for project tasks
  category: developer-experience
  stacks: [all]
  stages: [setup]
  complexity: beginner
  tags: [dx, automation, scripts]
  solves: No standard way to run common development tasks
  evidence_signals: [no Makefile, few npm scripts, undocumented commands]
  anti_signals: [Makefile with documented targets, comprehensive npm scripts, Justfile]

- name: editor-config
  display: Editor Configuration
  description: Share editor settings with .editorconfig and workspace settings
  category: developer-experience
  stacks: [all]
  stages: [setup]
  complexity: beginner
  tags: [dx, editor, consistency]
  solves: Different developers use different indent/encoding settings
  evidence_signals: [no .editorconfig, no .vscode/settings.json, mixed tabs/spaces]
  anti_signals: [.editorconfig exists, .vscode/settings.json shared]

- name: code-generation
  display: Code Generation
  description: Generate boilerplate code from templates (scaffolding, CRUD, etc.)
  category: developer-experience
  stacks: [all]
  stages: [build]
  complexity: intermediate
  tags: [dx, automation, scaffolding]
  solves: Repetitive boilerplate when adding new features
  evidence_signals: [repeated file patterns, manual copy-paste for new features]
  anti_signals: [generator scripts, plop/hygen configured, template directories]
