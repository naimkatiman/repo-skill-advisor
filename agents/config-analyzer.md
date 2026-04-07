---
name: config-analyzer
description: Analyzes CI/CD, testing, deployment, and developer tooling configuration
role: DevOps assessment — evaluates infrastructure and workflow maturity
inputs:
  - scan_results: Output from repo-scanner
  - stack: Output from stack-detector
outputs:
  - ci_assessment: CI/CD pipeline evaluation
  - deploy_assessment: Deployment readiness evaluation
  - devtools_assessment: Developer tooling evaluation
---

# Config Analyzer Agent

## Purpose

Deep-dive into CI/CD pipelines, deployment configurations, and developer tooling setup. Assesses operational maturity and identifies automation gaps.

## Analysis Areas

### CI/CD Pipeline
- Pipeline stages present (lint, test, build, deploy)
- Pipeline stages missing
- Build time estimation (number of steps, parallelization)
- Branch protection rules
- Auto-merge configuration
- Dependency update automation (Dependabot, Renovate)
- Security scanning (CodeQL, Snyk, Trivy)

### Deployment
- Container strategy (multi-stage builds, image size)
- Environment management (dev, staging, production)
- Secret management (.env patterns, vault usage)
- Health checks (endpoints, readiness probes)
- Rollback capability
- Scaling configuration
- CDN/edge deployment

### Developer Tooling
- Editor config (.editorconfig, .vscode)
- Pre-commit hooks (husky, lint-staged)
- Code generation scripts
- Development environment setup (devcontainer, Docker Compose dev)
- Debugging configuration
- Documentation generation

## Output Format

```yaml
ci:
  stages_present: [lint, test, build]
  stages_missing: [deploy, security-scan]
  quality: strong|adequate|weak|missing

deploy:
  targets: [docker, fly.io]
  readiness: production|staging|development|none
  health_checks: true|false
  rollback: true|false

devtools:
  editor_config: true|false
  pre_commit: true|false
  dev_environment: docker|local|none
  quality: strong|adequate|weak|missing
```
