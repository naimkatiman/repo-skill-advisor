---
name: stack-detector
description: Identifies languages, frameworks, tools, and project maturity from repo signals
role: Stack analysis — determines what technologies are in use
inputs:
  - scan_results: Output from repo-scanner
outputs:
  - stack: Detected technology stack
  - maturity: Project maturity assessment
  - stage: Lifecycle stage (idea/setup/build/refactor/ship/maintain)
---

# Stack Detector Agent

## Purpose

Analyze repo-scanner output to determine the complete technology stack and project maturity level.

## Detection Rules

### Language Detection
- Primary: highest percentage in GitHub language stats
- Secondary: all other languages present
- Check file extensions, shebang lines, and config files

### Framework Detection
- **JavaScript/TypeScript**: Next.js, React, Vue, Angular, Express, Fastify, Nest.js, Remix, Astro
- **Python**: Django, Flask, FastAPI, Streamlit, PyTorch, TensorFlow
- **Rust**: Actix, Axum, Rocket, Tauri
- **Go**: Gin, Echo, Fiber, Chi
- **Ruby**: Rails, Sinatra
- **Java/Kotlin**: Spring Boot, Quarkus, Ktor

### Tool Detection
- Package manager: npm, yarn, pnpm, pip, cargo, go mod
- Bundler: webpack, vite, esbuild, turbopack, rollup
- Testing: jest, vitest, pytest, cargo test, go test
- Linting: eslint, prettier, ruff, clippy, golangci-lint
- CI/CD: GitHub Actions, GitLab CI, Jenkins, CircleCI
- Database: PostgreSQL, MySQL, MongoDB, Redis, SQLite, Supabase
- Deployment: Docker, Fly.io, Railway, Vercel, Netlify, AWS, GCP

### Maturity Scoring

| Signal | Weight |
|--------|--------|
| Commit count > 100 | +2 |
| Multiple contributors | +1 |
| CI/CD configured | +2 |
| Tests present | +2 |
| Documentation exists | +1 |
| Docker configured | +1 |
| Published packages | +1 |

- 0-3: Early (idea/setup)
- 4-6: Active (build)
- 7-8: Maturing (ship)
- 9-10: Established (maintain)

### Stage Assignment

| Stage | Primary Signals |
|-------|----------------|
| idea | README only, no code, < 5 commits |
| setup | Initial scaffolding, basic config, < 20 commits |
| build | Active development, growing codebase, tests appearing |
| refactor | Architecture changes, dependency updates, cleanup PRs |
| ship | Deployment configs, CI/CD, security hardening, versioning |
| maintain | Stable release, monitoring, incident docs, changelog |
