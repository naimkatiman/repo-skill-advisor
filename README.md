<div align="center">

# repo-skill-advisor

[![CI](https://github.com/naimkatiman/repo-skill-advisor/actions/workflows/ci.yml/badge.svg)](https://github.com/naimkatiman/repo-skill-advisor/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/naimkatiman/repo-skill-advisor?style=flat)](https://github.com/naimkatiman/repo-skill-advisor/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/naimkatiman/repo-skill-advisor?style=flat)](https://github.com/naimkatiman/repo-skill-advisor/network/members)

![Skills](https://img.shields.io/badge/skills-80-blue)
![Categories](https://img.shields.io/badge/categories-10-green)
![Agents](https://img.shields.io/badge/agents-7-orange)
![Tests](https://img.shields.io/badge/tests-22_passing-brightgreen)
![Node](https://img.shields.io/badge/node-%3E%3D18-339933?logo=node.js&logoColor=white)
![Claude Code](https://img.shields.io/badge/Claude_Code-Plugin-8A2BE2?logo=data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJzNC40OCAxMCAxMCAxMCAxMC00LjQ4IDEwLTEwUzE3LjUyIDIgMTIgMnoiIGZpbGw9IiNmZmYiLz48L3N2Zz4=)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)

**80 skills | 10 categories | 7 agents | 6-axis scoring | 5 commands | 22 tests**

Precision skill recommendation engine for GitHub repositories.
Analyzes any repo and returns only the highest-value, repo-specific skill recommendations.
No bloat. No filler. No generic advice.

</div>

---

## Demo

https://github.com/user-attachments/assets/demo-video

> *60-second walkthrough: pipeline, scoring, commands, and live analysis output. Built with [Remotion](https://remotion.dev).*

The demo video is located at [`video/out/demo.mp4`](video/out/demo.mp4). To rebuild it:

```bash
cd video
npm install
npm run render
```

---

## What's New

### v1.0.0 — Launch Release (Apr 2026)

- **Full analysis engine** — 6-step pipeline: scan, detect, analyze, match, rank, report
- **80 curated skills** across 10 categories with evidence-based scoring
- **7 specialized agents** — repo-scanner, stack-detector, gap-analyzer, skill-matcher, language-analyzer, config-analyzer, report-generator
- **5 slash commands** — `/analyze`, `/daily`, `/quick`, `/compare`, `/recommend`
- **Express API server** — 5 REST endpoints for programmatic access
- **6-axis scoring system** — direct fit, usefulness, time saved, mistake reduction, beginner-friendliness, stage fit
- **3 lifecycle hooks** — pre-analysis, post-analysis, pre-daily with webhook support
- **3 report templates** — full, daily, quick with structured markdown output
- **22 passing tests** — registry validation, scoring engine, scanner, renderer
- **GitHub Actions CI** — Node 18, 20, 22 matrix testing

> See the full [CHANGELOG.md](CHANGELOG.md) for details.

---

## Quick Start

### 1. Clone and install

```bash
git clone https://github.com/naimkatiman/repo-skill-advisor.git
cd repo-skill-advisor
npm install
```

### 2. Configure (optional)

```bash
cp .env.example .env
# Add GITHUB_TOKEN for higher API rate limits
```

### 3. Use it

**As a Claude Code plugin** — use slash commands directly:

```
/analyze https://github.com/user/repo
```

**As a CLI:**

```bash
node scripts/analyze.js https://github.com/user/repo
```

**As an API server:**

```bash
npm run serve  # starts on http://localhost:3456
```

---

## Demo

```
$ /analyze https://github.com/user/trading-app

  [1/6] Scanning repository structure...
  [2/6] Detecting technology stack...
  [3/6] Analyzing capability gaps...
  [4/6] Matching skills from registry...
  [5/6] Ranking and filtering...
  [6/6] Generating report...

# Full Analysis Report: trading-app

## 1. One-line verdict
This repo most needs **testing** — it's a critical gap for a project at the ship stage.

## 2. Project snapshot
- Stage: ship (maturity: 7/10)
- Stack: typescript / next.js, fastify
- Gaps: Testing, Linting, Security Policy

## 3. Must-have skills (score >= 42/60)

### Unit Testing Setup (Score: 48/60)
| Axis                  | Score |
|-----------------------|-------|
| Direct Fit            | 8/10  |
| Immediate Usefulness  | 9/10  |
| Time Saved            | 9/10  |
| Mistake Reduction     | 8/10  |
| Beginner-Friendliness | 9/10  |
| Stage Fit             | 5/10  |

## 6. Next best action
Start with Unit Testing Setup.
```

---

## How It Works

```mermaid
flowchart LR
    A["1. Scan"] --> B["2. Detect"]
    B --> C["3. Analyze"]
    C --> D["4. Match"]
    D --> E["5. Rank"]
    E --> F["6. Report"]
```

| Step | Agent | What it does |
|------|-------|-------------|
| **Scan** | `repo-scanner` | Fetches repo structure, configs, README, key file detection |
| **Detect** | `stack-detector` | Identifies languages, frameworks, tools, deployment targets, maturity |
| **Analyze** | `gap-analyzer` | Compares against best-practice baselines, identifies missing capabilities |
| **Match** | `skill-matcher` | Scores 80 registry skills against detected gaps on 6 axes |
| **Rank** | Scoring rules | Applies thresholds (42/60 must-have, 30/60 nice-to-have), caps at 5 |
| **Report** | `report-generator` | Produces structured markdown from selected template |

> The `language-analyzer` and `config-analyzer` agents run in parallel with `stack-detector` for deeper code quality and DevOps assessment. See [AGENTS.md](AGENTS.md) for the full catalog.

---

## Commands

| I want to... | Use this command | Output |
|-------------|-----------------|--------|
| Get full skill recommendations for a repo | `/analyze <url>` | Detailed report with 6-axis scores |
| Get a fast top-3 scan | `/quick <url>` | 3 skills, one line each |
| See what changed since yesterday | `/daily <url>` | Delta report: new, still valid, remove |
| Compare two repos side by side | `/compare <url1> <url2>` | Shared gaps + per-repo recommendations |
| Browse skills by category | `/recommend <category>` | All skills in that category |

> See [COMMANDS-QUICK-REF.md](COMMANDS-QUICK-REF.md) for full reference.

---

## Scoring System

Every candidate skill is scored on **6 axes** (0-10 each, 60 max):

| Axis | What it measures | Example: score 10 |
|------|-----------------|-------------------|
| **Direct Fit** | Does this skill match the repo's stack? | Skill is purpose-built for this exact stack |
| **Immediate Usefulness** | Can they use it right now? | Zero prerequisites, instant value |
| **Time Saved** | How much time does it save? | Saves hours per week |
| **Mistake Reduction** | Does it prevent errors? | Prevents critical data loss or security bugs |
| **Beginner-Friendliness** | Can a beginner apply it? | Self-explanatory, anyone can use it |
| **Stage Fit** | Does it fit the repo's lifecycle? | Exactly what this stage needs |

### Thresholds

| Score | Classification | Action |
|-------|---------------|--------|
| >= 42/60 | **Must-have** | Start now — high confidence recommendation |
| >= 30/60 | **Nice-to-have** | Valuable but not urgent |
| < 30/60 | **Skip** | Not worth it at this stage |

### Hard Rules

- Maximum 5 skills per recommendation — never padded
- Every recommendation must cite specific repo evidence
- Two skills solving the same problem — keep only the higher scorer
- Popular but irrelevant skills are auto-skipped (Direct Fit = 0)

> Full scoring details in [rules/scoring.md](rules/scoring.md)

---

## Skill Registry

**80 curated skills** across **10 categories**:

| Category | Count | Focus Areas | Stacks |
|----------|-------|-------------|--------|
| [Testing](skills/registry/testing.md) | 8 | Unit, integration, E2E, coverage, contracts, load, mutation | All |
| [CI/CD](skills/registry/ci-cd.md) | 8 | GitHub Actions, auto-deploy, branch protection, security scanning | All |
| [Code Quality](skills/registry/code-quality.md) | 8 | Linting, formatting, TypeScript strict, pre-commit, complexity | All |
| [Documentation](skills/registry/documentation.md) | 8 | README, API docs, ADRs, contributing, changelog, runbooks | All |
| [Security](skills/registry/security.md) | 8 | Secrets, auth, headers, input validation, rate limiting, CSRF | All |
| [Deployment](skills/registry/deployment.md) | 8 | Docker, PaaS, serverless, health checks, CDN, rollback | All |
| [Monitoring](skills/registry/monitoring.md) | 8 | Error tracking, structured logging, APM, uptime, tracing | All |
| [Architecture](skills/registry/architecture.md) | 8 | ADRs, API design, database, caching, feature flags, monorepo | All |
| [Developer Experience](skills/registry/developer-experience.md) | 8 | Dev environment, hot reload, debugging, CLI tools, git hooks | All |
| [Data](skills/registry/data.md) | 8 | Migrations, ORM, seed data, backups, pooling, optimization | All |

> Each skill has `evidence_signals` (what indicates it's needed) and `anti_signals` (what indicates it's already covered). See [docs/skill-schema.md](docs/skill-schema.md) for the full schema reference.

---

## What's Inside

```
repo-skill-advisor/
|
|-- agents/                          # 7 specialized analysis agents
|   |-- repo-scanner.md              # Entry point — repo structure + signal detection
|   |-- stack-detector.md            # Language, framework, tool identification
|   |-- gap-analyzer.md              # Best-practice baseline comparison
|   |-- skill-matcher.md             # 6-axis scoring against registry
|   |-- language-analyzer.md         # Code quality + idiomatic patterns
|   |-- config-analyzer.md           # CI/CD, deployment, DevOps assessment
|   |-- report-generator.md          # Final report assembly
|
|-- skills/registry/                 # 80 curated skills, 10 categories
|   |-- testing.md                   # Unit, integration, E2E, coverage, contracts
|   |-- ci-cd.md                     # GitHub Actions, deploy, branch protection
|   |-- code-quality.md              # Linting, formatting, TypeScript, hooks
|   |-- documentation.md             # README, API docs, ADRs, onboarding
|   |-- security.md                  # Auth, secrets, headers, validation
|   |-- deployment.md                # Docker, PaaS, serverless, health checks
|   |-- monitoring.md                # Error tracking, logging, APM, alerting
|   |-- architecture.md              # ADRs, API design, caching, feature flags
|   |-- developer-experience.md      # Dev environment, debugging, CLI tools
|   |-- data.md                      # Migrations, ORM, caching, optimization
|   |-- README.md                    # Registry schema documentation
|
|-- scripts/                         # CLI + API server + core engine
|   |-- analyze.js                   # Full analysis CLI entry point
|   |-- daily.js                     # Daily delta report CLI
|   |-- server.js                    # Express API server (port 3456)
|   |-- lib/
|       |-- engine.js                # Registry loading, scoring, ranking
|       |-- scanner.js               # GitHub API integration, signal detection
|       |-- renderer.js              # Report generation from templates
|       |-- hooks.js                 # Lifecycle hook runner
|
|-- hooks/                           # Lifecycle automation
|   |-- pre-analysis.js              # URL validation, rate limit check
|   |-- post-analysis.js             # Save report, log duration, webhook
|   |-- pre-daily.js                 # Load previous report for delta
|   |-- README.md                    # Hook system documentation
|
|-- rules/                           # Scoring and analysis standards
|   |-- scoring.md                   # 6-axis scoring framework + thresholds
|   |-- output-format.md             # Report structure requirements
|   |-- analysis-standards.md        # What to analyze + quality gates
|
|-- templates/                       # Report templates
|   |-- full-report.md               # Detailed analysis with score breakdowns
|   |-- daily-report.md              # Delta report with changes section
|   |-- quick-report.md              # Fast scan, top 3 only
|
|-- tests/                           # Validation suite
|   |-- run-all.js                   # 22 tests: registry, scoring, scanner, renderer
|   |-- validate-registry.js         # Schema compliance checker
|
|-- docs/                            # Guides and references
|   |-- getting-started.md           # Installation + first analysis walkthrough
|   |-- architecture.md              # System design with Mermaid diagrams
|   |-- api-reference.md             # All REST endpoints with examples
|   |-- customization.md             # Adding skills, adjusting thresholds
|   |-- skill-schema.md              # Complete skill entry schema reference
|
|-- .claude/
|   |-- commands/                    # 5 slash commands
|   |   |-- analyze.md               # /analyze <url>
|   |   |-- daily.md                 # /daily <url>
|   |   |-- quick.md                 # /quick <url>
|   |   |-- compare.md              # /compare <url1> <url2>
|   |   |-- recommend.md            # /recommend <category>
|   |-- skills/
|       |-- SKILL.md                 # Core skill definition for Claude Code
|
|-- .github/
|   |-- workflows/ci.yml            # CI pipeline (Node 18, 20, 22)
|   |-- ISSUE_TEMPLATE/             # Bug report, feature request, skill request
|   |-- PULL_REQUEST_TEMPLATE.md    # PR checklist
|   |-- CODEOWNERS                  # Code ownership rules
|
|-- plugin.json                      # Claude Code plugin manifest
|-- .mcp.json                        # MCP server configuration
|-- .editorconfig                    # Editor consistency
|-- .nvmrc                           # Node version (18)
|-- .markdownlint.json               # Markdown linting rules
|-- package.json                     # Project metadata + scripts
|-- CLAUDE.md                        # Agent-facing project context
|-- CONTRIBUTING.md                  # How to contribute
|-- CODE_OF_CONDUCT.md               # Community standards
|-- SECURITY.md                      # Security policy
|-- CHANGELOG.md                     # Version history
|-- LICENSE                          # MIT
```

---

## Key Concepts

### Agents

Agents are specialized analysis modules that execute in a defined pipeline. Each agent has YAML frontmatter defining its role, inputs, and outputs. The pipeline flows: **scan** → **detect** (parallel fan-out) → **analyze** → **match** → **report**.

```yaml
# Example: agents/repo-scanner.md
---
name: repo-scanner
description: First-pass scanner that detects repo structure and signals
role: Entry point agent — runs first, feeds context to all other agents
inputs:
  - repo_url: GitHub repository URL
outputs:
  - file_tree, key_files, readme_content, repo_metadata
---
```

> See [AGENTS.md](AGENTS.md) for the complete agent catalog with when-to-use guidance.

### Skills

Skills are curated capabilities in the registry. Each skill has evidence signals (how to detect it's needed), anti-signals (how to detect it's already covered), and metadata for scoring.

```yaml
# Example: skills/registry/testing.md
- name: unit-testing-setup
  display: Unit Testing Setup
  stacks: [all]
  stages: [setup, build]
  complexity: beginner
  solves: No tests exist — bugs ship undetected
  evidence_signals: [no test files, no test scripts in package.json]
  anti_signals: [jest.config exists, test/ directory with files]
```

> See [docs/skill-schema.md](docs/skill-schema.md) for the complete schema reference.

### Hooks

Hooks are lifecycle scripts that run before or after analysis. They handle validation, report saving, webhook notifications, and delta comparison.

```javascript
// hooks/post-analysis.js — saves report + optional webhook
module.exports = async function postAnalysis(context) {
  // context.repoUrl, context.report, context.recommendations
  saveReport(context.report);
  if (process.env.WEBHOOK_URL) notifyWebhook(context);
  return context;
};
```

> See [hooks/README.md](hooks/README.md) for all available hooks.

### Rules

Rules govern scoring thresholds, output format, and analysis standards. They ensure consistency across all recommendations.

| Rule File | Purpose |
|-----------|---------|
| `rules/scoring.md` | 6-axis scoring framework, thresholds (42/60, 30/60) |
| `rules/output-format.md` | Required report sections, tone, evidence requirements |
| `rules/analysis-standards.md` | What signals to check, quality gates |

---

## API Reference

Start the server with `npm run serve` (default port 3456).

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| `GET` | `/health` | — | Health check with version and timestamp |
| `GET` | `/api/v1/registry` | — | List all 10 categories with skill counts |
| `GET` | `/api/v1/registry/:category` | — | List all 8 skills in a category |
| `POST` | `/api/v1/analyze` | `{ "url": "..." }` | Full analysis with scored recommendations |
| `POST` | `/api/v1/quick` | `{ "url": "..." }` | Quick scan returning top 3 skills |

> See [docs/api-reference.md](docs/api-reference.md) for request/response examples.

---

## Configuration

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `GITHUB_TOKEN` | Recommended | — | GitHub API token for higher rate limits (5000/hr vs 60/hr) |
| `PORT` | No | `3456` | API server port |
| `WEBHOOK_URL` | No | — | Post-analysis webhook notification URL |

---

## Requirements

- **Node.js** >= 18.0.0
- **npm** (included with Node.js)
- **GitHub token** (optional but recommended — unauthenticated API is rate-limited to 60 requests/hour)

---

## Installation

### As a Claude Code Plugin (recommended)

```bash
git clone https://github.com/naimkatiman/repo-skill-advisor.git
cd repo-skill-advisor
npm install
```

The slash commands (`/analyze`, `/daily`, `/quick`, `/compare`, `/recommend`) are automatically available in Claude Code.

### Manual / Standalone

```bash
git clone https://github.com/naimkatiman/repo-skill-advisor.git
cd repo-skill-advisor
npm install
cp .env.example .env          # configure GITHUB_TOKEN
npm run serve                  # start API server
# or
node scripts/analyze.js <url>  # run CLI directly
```

---

## Testing

```bash
npm test              # Run all 22 tests (registry, scoring, scanner, renderer, hooks)
npm run validate      # Validate registry schema (80 skills, 10 categories)
```

Tests cover:
- Registry integrity (80 skills, 10 categories, 8 per category, no duplicates)
- Schema compliance (required fields, valid enums, valid stages)
- Scoring engine (6-axis scores, thresholds, deduplication, MAX_SKILLS cap)
- Scanner (URL parsing, GitHub API integration)
- Renderer (full and quick report generation)
- Hook system (context passthrough, missing hook handling)

---

<details>
<summary><strong>FAQ</strong></summary>

### How does it decide which skills to recommend?

Every candidate skill from the 80-skill registry is scored on 6 axes (0-10 each). Skills scoring >= 42/60 are "must-have", >= 30/60 are "nice-to-have". Maximum 5 skills returned. If two skills solve the same problem, only the higher scorer survives.

### Can I add my own skills?

Yes. Add a new entry to the appropriate category file in `skills/registry/` following the schema in [docs/skill-schema.md](docs/skill-schema.md), then run `npm run validate`.

### Does it work with private repos?

Yes, if you set `GITHUB_TOKEN` in your `.env` with a token that has read access to the private repo.

### What if no skills qualify?

The engine returns fewer than 5 (or zero) recommendations. It never pads the list with weak suggestions.

### Can I change the scoring thresholds?

Yes. Edit `MUST_HAVE_THRESHOLD` and `NICE_TO_HAVE_THRESHOLD` in `scripts/lib/engine.js`. See [docs/customization.md](docs/customization.md).

### How is this different from generic "awesome lists"?

Awesome lists are static collections. This engine actively scans a specific repo, detects its stack and gaps, and recommends only skills that have evidence-based justification for *that particular repo*.

</details>

---

## Contributing

We welcome contributions — new skills, agent improvements, bug fixes, and documentation.

See [CONTRIBUTING.md](CONTRIBUTING.md) for:
- Development setup
- How to add a new skill (with schema and checklist)
- How to add a new agent
- How to add a new command
- Pull request process

---

## License

[MIT](LICENSE) — use it however you want.

---

<div align="center">

Built for [Claude Code](https://github.com/anthropics/claude-code) | Created by [@naimkatiman](https://github.com/naimkatiman)

</div>
