---
category: ci-cd
description: Continuous integration and deployment pipelines
count: 8
---

# CI/CD Skills

- name: github-actions-setup
  display: GitHub Actions CI
  description: Set up automated lint, test, and build pipeline with GitHub Actions
  category: ci-cd
  stacks: [all]
  stages: [setup, build]
  complexity: beginner
  tags: [ci, automation, github]
  solves: No automated checks — broken code merges freely
  evidence_signals: [no .github/workflows, no CI config of any kind]
  anti_signals: [.github/workflows/ has yml files, other CI system configured]

- name: automated-deployment
  display: Automated Deployment
  description: Deploy automatically on merge to main branch
  category: ci-cd
  stacks: [all]
  stages: [ship]
  complexity: intermediate
  tags: [cd, deployment, automation]
  solves: Manual deployments are slow and error-prone
  evidence_signals: [deployment config exists but no deploy workflow, manual deploy scripts]
  anti_signals: [deploy job in CI pipeline, auto-deploy configured on PaaS]

- name: branch-protection
  display: Branch Protection Rules
  description: Require PR reviews, passing CI, and up-to-date branches before merge
  category: ci-cd
  stacks: [all]
  stages: [build, ship]
  complexity: beginner
  tags: [git, quality, workflow]
  solves: Direct pushes to main bypass quality checks
  evidence_signals: [no branch protection, direct commits to main, no required reviews]
  anti_signals: [branch protection configured, required reviewers, status checks required]

- name: dependency-updates
  display: Automated Dependency Updates
  description: Configure Dependabot or Renovate for automated dependency PRs
  category: ci-cd
  stacks: [all]
  stages: [build, maintain]
  complexity: beginner
  tags: [dependencies, security, automation]
  solves: Dependencies go stale, accumulating security vulnerabilities
  evidence_signals: [outdated dependencies, no dependabot.yml, no renovate config]
  anti_signals: [dependabot.yml exists, renovate.json exists, dependency PRs visible]

- name: release-automation
  display: Release Automation
  description: Automate versioning, changelogs, and package publishing
  category: ci-cd
  stacks: [all]
  stages: [ship, maintain]
  complexity: intermediate
  tags: [release, versioning, changelog]
  solves: Manual releases are inconsistent and slow
  evidence_signals: [published packages, no release workflow, manual version bumps]
  anti_signals: [release workflow exists, semantic-release configured, changesets]

- name: preview-deployments
  display: Preview Deployments
  description: Deploy PR branches to temporary preview URLs for review
  category: ci-cd
  stacks: [typescript, javascript]
  stages: [build, ship]
  complexity: intermediate
  tags: [ci, review, deployment]
  solves: Reviewers can't see changes without running locally
  evidence_signals: [web app, PR-based workflow, no preview deploy config]
  anti_signals: [vercel preview, netlify deploy-preview, cloudflare pages preview]

- name: monorepo-ci
  display: Monorepo CI Optimization
  description: Only build/test packages affected by changes in a monorepo
  category: ci-cd
  stacks: [all]
  stages: [build, ship]
  complexity: advanced
  tags: [ci, monorepo, performance]
  solves: CI runs everything on every change, wasting time
  evidence_signals: [monorepo with workspaces, long CI times, no path filtering]
  anti_signals: [turborepo/nx configured, path filters in CI, affected-only scripts]

- name: security-scanning
  display: CI Security Scanning
  description: Add automated security scanning to CI pipeline
  category: ci-cd
  stacks: [all]
  stages: [ship, maintain]
  complexity: intermediate
  tags: [security, ci, scanning]
  solves: Vulnerable code and dependencies ship without detection
  evidence_signals: [no security scan in CI, no CodeQL, no Snyk/Trivy]
  anti_signals: [CodeQL workflow, snyk test in CI, trivy scan configured]
