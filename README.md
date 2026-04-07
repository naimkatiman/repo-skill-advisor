<p align="center">
  <h1 align="center">repo-skill-advisor</h1>
  <p align="center">
    <strong>Precision skill recommendations for any GitHub repository</strong>
  </p>
  <p align="center">
    <a href="https://github.com/naimkatiman/repo-skill-advisor/actions/workflows/ci.yml"><img src="https://github.com/naimkatiman/repo-skill-advisor/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
    <a href="https://github.com/naimkatiman/repo-skill-advisor/blob/master/LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="License: MIT"></a>
    <img src="https://img.shields.io/badge/skills-80-blue" alt="80 Skills">
    <img src="https://img.shields.io/badge/categories-10-green" alt="10 Categories">
    <img src="https://img.shields.io/badge/Claude_Code-Plugin-8A2BE2" alt="Claude Code Plugin">
    <img src="https://img.shields.io/badge/tests-22_passing-brightgreen" alt="22 Tests Passing">
    <img src="https://img.shields.io/badge/node-%3E%3D18-339933" alt="Node >= 18">
  </p>
</p>

---

Analyzes any GitHub repo and returns only the highest-value, repo-specific skill recommendations. No bloat, no filler, no generic advice.

- **Scans** any GitHub repository structure, configs, workflows, and code patterns
- **Scores** candidate skills on 6 axes (direct fit, usefulness, time saved, mistake reduction, beginner-friendliness, stage fit)
- **Returns** max 5 actionable recommendations backed by repo evidence

## Demo

```
$ /analyze https://github.com/user/trading-app

  Analyzing: https://github.com/user/trading-app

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

## Quick Start

### As a Claude Code Plugin

```bash
# 1. Clone into your Claude Code plugins directory
git clone https://github.com/naimkatiman/repo-skill-advisor.git

# 2. Install dependencies
cd repo-skill-advisor && npm install

# 3. Use the slash commands
/analyze https://github.com/user/repo    # Full analysis
/quick https://github.com/user/repo      # 30-second scan, top 3 only
/daily https://github.com/user/repo      # Daily delta report
/compare repo1-url repo2-url             # Side-by-side comparison
/recommend testing                        # Browse skill category
```

### As a Standalone API

```bash
# Start the API server
npm run serve

# Endpoints
curl http://localhost:3456/health
curl http://localhost:3456/api/v1/registry
curl -X POST http://localhost:3456/api/v1/analyze -H 'Content-Type: application/json' -d '{"url":"https://github.com/user/repo"}'
curl -X POST http://localhost:3456/api/v1/quick -H 'Content-Type: application/json' -d '{"url":"https://github.com/user/repo"}'
```

### As a CLI

```bash
node scripts/analyze.js https://github.com/user/repo
node scripts/daily.js https://github.com/user/repo
```

## How It Works

```mermaid
flowchart LR
    A[Scan] --> B[Detect]
    B --> C[Analyze]
    C --> D[Match]
    D --> E[Rank]
    E --> F[Report]

    A -- "repo-scanner agent" --> A
    B -- "stack-detector agent" --> B
    C -- "gap-analyzer agent" --> C
    D -- "skill-matcher agent" --> D
    E -- "scoring rules" --> E
    F -- "report-generator agent" --> F
```

| Step | Agent | What it does |
|------|-------|-------------|
| **Scan** | `repo-scanner` | Inspects repo structure, files, configs, README |
| **Detect** | `stack-detector` | Identifies languages, frameworks, tools, maturity |
| **Analyze** | `gap-analyzer` | Finds missing capabilities vs best-practice baselines |
| **Match** | `skill-matcher` | Scores registry skills against detected gaps |
| **Rank** | Scoring rules | Filters to top 5, splits must-have vs nice-to-have |
| **Report** | `report-generator` | Produces structured markdown output |

## Commands

| Command | Description | Output |
|---------|-------------|--------|
| `/analyze <url>` | Full repo analysis with skill recommendations | Detailed report with scores |
| `/quick <url>` | Fast 30-second scan | Top 3 skills, one line each |
| `/daily <url>` | Daily delta report | What changed, add/remove |
| `/compare <url1> <url2>` | Side-by-side skill gap comparison | Shared gaps + per-repo recs |
| `/recommend <category>` | Browse skill registry by category | All skills in category |

## Scoring System

Every candidate skill is scored on **6 axes** (0-10 each, 60 max):

| Axis | What it measures |
|------|-----------------|
| **Direct Fit** | How closely does this skill match the repo's actual stack? |
| **Immediate Usefulness** | Can the user apply this skill today? |
| **Time Saved** | How much time does it save vs manual? |
| **Mistake Reduction** | Does it prevent bugs, errors, or bad practices? |
| **Beginner-Friendliness** | Can a beginner use it? |
| **Stage Fit** | Does it match the repo's lifecycle stage? |

**Thresholds:**
- `>= 42/60` — **Must-have**
- `>= 30/60` — **Nice-to-have**
- `< 30/60` — Skip

**Hard rules:** Max 5 skills. No padding. No duplicates. Every recommendation cites repo evidence.

## Skill Registry

**80 curated skills** across **10 categories**:

| Category | Skills | Focus |
|----------|--------|-------|
| [Testing](skills/registry/testing.md) | 8 | Unit, integration, E2E, coverage, contracts |
| [CI/CD](skills/registry/ci-cd.md) | 8 | GitHub Actions, deployment, branch protection |
| [Code Quality](skills/registry/code-quality.md) | 8 | Linting, formatting, TypeScript, hooks |
| [Documentation](skills/registry/documentation.md) | 8 | README, API docs, architecture, onboarding |
| [Security](skills/registry/security.md) | 8 | Auth, secrets, headers, validation, CSRF |
| [Deployment](skills/registry/deployment.md) | 8 | Docker, PaaS, serverless, health checks |
| [Monitoring](skills/registry/monitoring.md) | 8 | Error tracking, logging, APM, alerting |
| [Architecture](skills/registry/architecture.md) | 8 | ADRs, API design, caching, feature flags |
| [Developer Experience](skills/registry/developer-experience.md) | 8 | Dev environment, debugging, CLI tools |
| [Data](skills/registry/data.md) | 8 | Migrations, ORM, caching, optimization |

## API Reference

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| `GET` | `/health` | — | Health check |
| `GET` | `/api/v1/registry` | — | List all categories |
| `GET` | `/api/v1/registry/:category` | — | List skills in category |
| `POST` | `/api/v1/analyze` | `{ "url": "..." }` | Full analysis |
| `POST` | `/api/v1/quick` | `{ "url": "..." }` | Quick scan (top 3) |

## Project Structure

```
repo-skill-advisor/
├── agents/              # 7 specialized analysis agents
│   ├── repo-scanner.md
│   ├── stack-detector.md
│   ├── gap-analyzer.md
│   ├── skill-matcher.md
│   ├── language-analyzer.md
│   ├── config-analyzer.md
│   └── report-generator.md
├── skills/registry/     # 80 curated skills across 10 categories
├── scripts/             # CLI + API server + core engine
│   ├── analyze.js       # Full analysis CLI
│   ├── daily.js         # Daily delta CLI
│   ├── server.js        # Express API server
│   └── lib/             # Core engine (scanner, scorer, renderer, hooks)
├── hooks/               # Lifecycle automation (pre/post analysis)
├── rules/               # Scoring rules, output format, analysis standards
├── templates/           # Report templates (full, daily, quick)
├── tests/               # 22 tests (registry, scoring, scanner, renderer)
├── docs/                # Guides and references
├── .claude/commands/    # 5 slash commands
└── .github/workflows/   # CI pipeline
```

## Configuration

Copy `.env.example` and set your values:

```bash
cp .env.example .env
```

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `GITHUB_TOKEN` | Recommended | — | GitHub API token for higher rate limits |
| `PORT` | No | `3456` | API server port |
| `WEBHOOK_URL` | No | — | Post-analysis webhook notification URL |

## Testing

```bash
npm test              # Run all 22 tests
npm run validate      # Validate registry schema
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for development setup, how to add skills, and PR guidelines.

## License

[MIT](LICENSE)

---

<p align="center">
  Built for <a href="https://github.com/anthropics/claude-code">Claude Code</a>
</p>
