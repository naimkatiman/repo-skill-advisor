# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [1.0.0] - 2026-04-07

### Added
- 7 specialized analysis agents (repo-scanner, stack-detector, gap-analyzer, skill-matcher, language-analyzer, config-analyzer, report-generator)
- 80 curated skills across 10 categories (testing, CI/CD, code quality, documentation, security, deployment, monitoring, architecture, developer experience, data)
- 6-axis scoring system (direct fit, usefulness, time saved, mistake reduction, beginner-friendliness, stage fit)
- 5 slash commands (/analyze, /daily, /quick, /compare, /recommend)
- Express API server with 5 endpoints
- 3 report templates (full, daily, quick)
- 3 lifecycle hooks (pre-analysis, post-analysis, pre-daily)
- 22 passing tests
- Registry schema validation
- GitHub Actions CI pipeline (Node 18, 20, 22)
- MCP server configuration
- Comprehensive documentation
