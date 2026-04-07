---
category: security
description: Authentication, scanning, secrets management, and hardening
count: 8
---

# Security Skills

- name: secrets-management
  display: Secrets Management
  description: Implement proper secrets handling with .env patterns and vault integration
  category: security
  stacks: [all]
  stages: [setup, build]
  complexity: beginner
  tags: [security, secrets, env]
  solves: Secrets hardcoded in code or committed to git
  evidence_signals: [no .env.example, secrets in code, no .gitignore for .env]
  anti_signals: [.env.example exists, vault integration, secrets in CI variables]

- name: dependency-audit
  display: Dependency Vulnerability Audit
  description: Scan dependencies for known security vulnerabilities
  category: security
  stacks: [all]
  stages: [build, ship, maintain]
  complexity: beginner
  tags: [security, dependencies, audit]
  solves: Vulnerable packages in dependency tree
  evidence_signals: [no npm audit / pip-audit in CI, outdated dependencies]
  anti_signals: [audit step in CI, snyk/dependabot configured, regular updates]

- name: auth-implementation
  display: Authentication Implementation
  description: Set up secure authentication with session or token management
  category: security
  stacks: [all]
  stages: [build]
  complexity: intermediate
  tags: [security, auth, sessions, jwt]
  solves: No authentication or insecure auth patterns
  evidence_signals: [user-facing app without auth, custom auth without best practices]
  anti_signals: [auth library configured, OAuth/OIDC setup, proper session management]

- name: security-headers
  display: Security Headers
  description: Configure HTTP security headers (CSP, CORS, HSTS, etc.)
  category: security
  stacks: [typescript, javascript, python, go]
  stages: [ship]
  complexity: intermediate
  tags: [security, headers, web]
  solves: Web app vulnerable to XSS, clickjacking, and data injection
  evidence_signals: [web app without security headers, no helmet/CSP config]
  anti_signals: [helmet configured, CSP headers set, security headers in next.config]

- name: input-validation
  display: Input Validation
  description: Validate and sanitize all user inputs at system boundaries
  category: security
  stacks: [all]
  stages: [build, ship]
  complexity: intermediate
  tags: [security, validation, zod, joi]
  solves: Unvalidated input causes injection, crashes, or data corruption
  evidence_signals: [API endpoints without validation, form inputs without sanitization]
  anti_signals: [zod/joi schemas, validation middleware, input sanitization]

- name: rate-limiting
  display: Rate Limiting
  description: Implement rate limiting on API endpoints to prevent abuse
  category: security
  stacks: [all]
  stages: [ship, maintain]
  complexity: intermediate
  tags: [security, api, rate-limit]
  solves: APIs vulnerable to brute force, scraping, or DDoS
  evidence_signals: [public API without rate limiting, no rate-limit middleware]
  anti_signals: [rate-limit middleware configured, upstash ratelimit, nginx limits]

- name: security-policy
  display: Security Policy
  description: Create SECURITY.md with vulnerability reporting instructions
  category: security
  stacks: [all]
  stages: [ship, maintain]
  complexity: beginner
  tags: [security, policy, community]
  solves: No way for security researchers to report vulnerabilities
  evidence_signals: [public repo without SECURITY.md, no security contact]
  anti_signals: [SECURITY.md exists, security email listed, bug bounty program]

- name: csrf-protection
  display: CSRF Protection
  description: Implement cross-site request forgery protection for state-changing requests
  category: security
  stacks: [typescript, javascript, python]
  stages: [build, ship]
  complexity: intermediate
  tags: [security, web, csrf]
  solves: State-changing requests vulnerable to cross-site attacks
  evidence_signals: [forms with POST/PUT/DELETE, no CSRF tokens, no SameSite cookies]
  anti_signals: [CSRF middleware configured, SameSite cookies, token validation]
