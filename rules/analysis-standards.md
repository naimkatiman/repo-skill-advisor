---
name: analysis-standards
version: "1.0"
description: Standards for repo analysis quality and consistency
---

# Analysis Standards

## What to Analyze

### Required Signals
- README.md content and completeness
- Directory structure and organization
- Package/dependency files (package.json, requirements.txt, Cargo.toml, go.mod, etc.)
- CI/CD configuration (.github/workflows, .gitlab-ci.yml, Jenkinsfile)
- Testing setup (test files, coverage config, test scripts)
- Docker/deployment configs (Dockerfile, docker-compose, fly.toml, railway.toml)
- Linting/formatting config (eslint, prettier, ruff, clippy)
- TypeScript/type checking config
- Security files (SECURITY.md, .env.example, secrets management)
- Documentation quality (docs/, wiki, API docs)
- Git history maturity (commit count, contributors, activity)
- Code architecture patterns

### Stack Detection Priority
1. Primary language (by file count and LOC)
2. Frameworks (Next.js, Django, Rails, etc.)
3. Build tools (webpack, vite, cargo, etc.)
4. Package manager (npm, yarn, pnpm, pip, cargo)
5. Database (postgres, mongo, redis, supabase)
6. Deployment target (Docker, serverless, PaaS)
7. Monorepo vs single-package

## Quality Gates

- Never recommend without repo evidence
- Never infer stack from repo name alone
- Never assume a file exists without checking
- Always verify maturity stage from actual signals, not assumptions
- Always check if a capability already exists before recommending it
