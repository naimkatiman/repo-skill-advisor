# Agents

repo-skill-advisor uses **7 specialized agents** organized in a pipeline. Each agent has YAML frontmatter defining its role, inputs, and outputs.

## Agent Pipeline

```mermaid
flowchart TD
    RS[repo-scanner] --> SD[stack-detector]
    RS --> LA[language-analyzer]
    RS --> CA[config-analyzer]
    SD --> GA[gap-analyzer]
    LA --> GA
    CA --> GA
    GA --> SM[skill-matcher]
    SM --> RG[report-generator]
```

## Agent Catalog

| I want to... | Use this agent | It does... |
|-------------|---------------|-----------|
| Scan a repo's structure and files | `repo-scanner` | Fetches file tree, README, key configs, metadata via GitHub API |
| Detect what technologies are used | `stack-detector` | Identifies languages, frameworks, tools, deployment targets, maturity |
| Assess code quality and patterns | `language-analyzer` | Evaluates idiomatic usage, type safety, async patterns per language |
| Evaluate CI/CD and DevOps setup | `config-analyzer` | Checks pipelines, Docker, secrets management, dev tooling |
| Find missing capabilities | `gap-analyzer` | Compares against best-practice baselines for web, API, production |
| Score skills against gaps | `skill-matcher` | Runs 6-axis scoring on all 80 registry skills, deduplicates, ranks |
| Produce the final report | `report-generator` | Selects template, populates sections, enforces quality checks |

## Agent Details

### repo-scanner

- **File:** [agents/repo-scanner.md](agents/repo-scanner.md)
- **Role:** Entry point — runs first, feeds all other agents
- **Inputs:** GitHub repo URL
- **Outputs:** File tree, key files present/missing, README content, repo metadata (stars, forks, commits)
- **Key behavior:** Detects presence of package.json, Dockerfile, CI configs, test files, linter configs, docs, and 30+ other key files

### stack-detector

- **File:** [agents/stack-detector.md](agents/stack-detector.md)
- **Role:** Technology identification and maturity assessment
- **Inputs:** Scan results from repo-scanner
- **Outputs:** Primary language, frameworks, tools, database, deployment targets, maturity score (0-10), lifecycle stage
- **Key behavior:** Assigns one of 6 stages: idea, setup, build, refactor, ship, maintain

### language-analyzer

- **File:** [agents/language-analyzer.md](agents/language-analyzer.md)
- **Role:** Code quality assessment beyond stack detection
- **Inputs:** Scan results + stack
- **Outputs:** Idiomatic score (1-10), code patterns, language-specific gaps
- **Key behavior:** Checks strict mode, type coverage, module consistency, async patterns (TypeScript); type hints, dependency pinning (Python); unsafe usage, clippy (Rust)

### config-analyzer

- **File:** [agents/config-analyzer.md](agents/config-analyzer.md)
- **Role:** DevOps and infrastructure assessment
- **Inputs:** Scan results + stack
- **Outputs:** CI assessment, deployment readiness, developer tooling quality
- **Key behavior:** Evaluates pipeline stages, container strategy, environment management, pre-commit hooks, debugging config

### gap-analyzer

- **File:** [agents/gap-analyzer.md](agents/gap-analyzer.md)
- **Role:** Best-practice comparison
- **Inputs:** Scan results + stack (combined from parallel agents)
- **Outputs:** Gap list with severity (critical/high/medium/low), existing capabilities
- **Key behavior:** Compares against 3 baselines: universal (all projects), web application, production

### skill-matcher

- **File:** [agents/skill-matcher.md](agents/skill-matcher.md)
- **Role:** Scoring and ranking
- **Inputs:** Gaps + stack + skill registry (80 skills)
- **Outputs:** Scored skills sorted by total, split into must-have/nice-to-have/skip
- **Key behavior:** 6-axis scoring, deduplication by primary tag, threshold enforcement (42/60, 30/60), max 5 cap

### report-generator

- **File:** [agents/report-generator.md](agents/report-generator.md)
- **Role:** Final output assembly
- **Inputs:** All upstream outputs + selected template
- **Outputs:** Formatted markdown report
- **Key behavior:** Quality checks: one-sentence verdict, evidence citations, no duplicates, no generic advice, concrete next action

## Execution Order

1. `repo-scanner` — always runs first
2. `stack-detector` + `language-analyzer` + `config-analyzer` — run in parallel
3. `gap-analyzer` — consumes combined parallel output
4. `skill-matcher` — scores against full registry
5. `report-generator` — assembles final output

## Adding a New Agent

See [CONTRIBUTING.md](CONTRIBUTING.md#how-to-add-a-new-agent) for the agent template and frontmatter requirements.
