# Architecture

## System Overview

```mermaid
flowchart TD
    subgraph Input
        URL[GitHub Repo URL]
    end

    subgraph Agents
        RS[repo-scanner]
        SD[stack-detector]
        LA[language-analyzer]
        CA[config-analyzer]
        GA[gap-analyzer]
        SM[skill-matcher]
        RG[report-generator]
    end

    subgraph Engine
        SC[Scoring Engine]
        REG[Skill Registry]
        RUL[Rules]
    end

    subgraph Output
        RPT[Markdown Report]
        API[JSON API Response]
    end

    URL --> RS
    RS --> SD & LA & CA
    SD & LA & CA --> GA
    GA --> SM
    REG --> SM
    RUL --> SC
    SC --> SM
    SM --> RG
    RG --> RPT & API
```

## Agent Pipeline

Agents execute in a defined order with parallel fan-out:

1. **repo-scanner** — Entry point. Fetches repo metadata, file tree, README, and key file detection.
2. **stack-detector** + **language-analyzer** + **config-analyzer** — Run in parallel. Detect stack, assess code quality, evaluate CI/DevOps.
3. **gap-analyzer** — Consumes combined output. Compares against best-practice baselines.
4. **skill-matcher** — Scores registry skills against gaps using 6-axis scoring.
5. **report-generator** — Assembles final output using templates.

## Core Engine (`scripts/lib/`)

| Module | Responsibility |
|--------|---------------|
| `engine.js` | Registry loading, skill scoring, ranking, filtering |
| `scanner.js` | GitHub API integration, repo scanning, signal detection |
| `renderer.js` | Report generation from templates |
| `hooks.js` | Lifecycle hook execution |

## Data Flow

```
GitHub API → Scanner → Scan Results
                          ↓
                    Stack Detection → Stack Object
                          ↓
                    Gap Analysis → Gaps Object
                          ↓
              Skill Registry + Scoring Rules
                          ↓
                    Skill Matching → Scored Skills
                          ↓
                    Filter & Rank → Recommendations
                          ↓
                    Render Report → Output
```

## Scoring Algorithm

Each skill is scored independently on 6 axes. The algorithm:

1. **Direct Fit** — Stack matching (language, frameworks, tools)
2. **Usefulness** — Evidence signal matching against scan results, with anti-signal penalties
3. **Time Saved** — Based on gap severity (critical=9, high=7, medium=5, low=3)
4. **Mistake Reduction** — Critical gap matching, category bonuses for security/testing
5. **Beginner-Friendly** — Complexity mapping (beginner=9, intermediate=6, advanced=3)
6. **Stage Fit** — Exact stage match=9, adjacent=6, 2-away=3

Deduplication: Primary tag-based. Only the highest-scoring skill per primary tag survives.

## Extension Points

- **New categories**: Add `.md` file to `skills/registry/` following schema
- **New agents**: Add `.md` file to `agents/` with YAML frontmatter
- **New commands**: Add `.md` file to `.claude/commands/`
- **Custom hooks**: Add `.js` file to `hooks/`
- **Custom templates**: Add `.md` file to `templates/`
