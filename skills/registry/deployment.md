---
category: deployment
description: Containers, PaaS, serverless, and infrastructure
count: 8
---

# Deployment Skills

- name: docker-setup
  display: Docker Containerization
  description: Create optimized Dockerfile with multi-stage builds
  category: deployment
  stacks: [all]
  stages: [build, ship]
  complexity: intermediate
  tags: [docker, containers, deployment]
  solves: "Works on my machine" — inconsistent environments
  evidence_signals: [no Dockerfile, server-side app, deployment target needs containers]
  anti_signals: [Dockerfile exists, docker-compose configured]

- name: docker-compose
  display: Docker Compose Development
  description: Set up multi-service development environment with Docker Compose
  category: deployment
  stacks: [all]
  stages: [setup, build]
  complexity: intermediate
  tags: [docker, development, services]
  solves: Complex local setup with database, cache, and services
  evidence_signals: [multiple services, database dependency, no docker-compose.yml]
  anti_signals: [docker-compose.yml exists, devcontainer configured]

- name: paas-deployment
  display: PaaS Deployment
  description: Deploy to Railway, Fly.io, Render, or Heroku with zero-ops
  category: deployment
  stacks: [all]
  stages: [ship]
  complexity: beginner
  tags: [deployment, paas, hosting]
  solves: App works locally but has no deployment target
  evidence_signals: [server app with no deployment config, no fly.toml/railway.toml]
  anti_signals: [fly.toml exists, railway.toml exists, vercel.json exists]

- name: serverless-deployment
  display: Serverless Deployment
  description: Deploy functions to AWS Lambda, Vercel Edge, or Cloudflare Workers
  category: deployment
  stacks: [typescript, javascript, python, go]
  stages: [ship]
  complexity: intermediate
  tags: [serverless, functions, edge]
  solves: Simple API or task that doesn't justify a full server
  evidence_signals: [simple API functions, event-driven architecture, cost-sensitive]
  anti_signals: [serverless.yml exists, vercel functions configured, edge functions present]

- name: health-checks
  display: Health Check Endpoints
  description: Add health, readiness, and liveness check endpoints
  category: deployment
  stacks: [all]
  stages: [ship, maintain]
  complexity: beginner
  tags: [deployment, monitoring, health]
  solves: No way to verify if the deployed app is actually working
  evidence_signals: [deployed app without /health endpoint, no readiness probe]
  anti_signals: [/health or /api/health endpoint, readiness probe configured]

- name: environment-management
  display: Environment Management
  description: Separate dev, staging, and production environment configurations
  category: deployment
  stacks: [all]
  stages: [ship]
  complexity: intermediate
  tags: [deployment, environments, config]
  solves: Production uses dev configs or vice versa
  evidence_signals: [single .env file, no environment separation, prod secrets in dev]
  anti_signals: [.env.production, environment-specific configs, staging environment]

- name: cdn-setup
  display: CDN and Edge Caching
  description: Configure CDN for static assets and edge caching
  category: deployment
  stacks: [typescript, javascript]
  stages: [ship, maintain]
  complexity: intermediate
  tags: [deployment, performance, cdn, caching]
  solves: Static assets served from origin, slow for global users
  evidence_signals: [web app without CDN, global users, static assets served from server]
  anti_signals: [CDN configured, edge caching headers, Cloudflare/CloudFront setup]

- name: rollback-strategy
  display: Rollback Strategy
  description: Plan and implement deployment rollback procedures
  category: deployment
  stacks: [all]
  stages: [ship, maintain]
  complexity: intermediate
  tags: [deployment, reliability, rollback]
  solves: Bad deploy with no way to quickly revert
  evidence_signals: [production deployment without rollback plan, no blue-green/canary]
  anti_signals: [rollback docs exist, blue-green configured, canary releases]
