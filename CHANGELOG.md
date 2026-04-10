# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

---

## [1.0.0] — Launch Release (Apr 2026)

### Added

- **7 specialized agents** — repo-scanner, stack-detector, gap-analyzer, skill-matcher, language-analyzer, config-analyzer, report-generator — organized in a parallel pipeline
- **80 curated skills** across 10 categories: testing (8), CI/CD (8), code quality (8), documentation (8), security (8), deployment (8), monitoring (8), architecture (8), developer experience (8), data (8)
- **6-axis scoring system** — direct fit, immediate usefulness, time saved, mistake reduction, beginner-friendliness, stage fit — with thresholds: 42/60 must-have, 30/60 nice-to-have
- **5 slash commands** — `/analyze`, `/daily`, `/quick`, `/compare`, `/recommend` — each with YAML frontmatter and structured prompts
- **Express API server** — 5 REST endpoints: `/health`, `/api/v1/registry`, `/api/v1/registry/:category`, `/api/v1/analyze`, `/api/v1/quick`
- **3 report templates** — full (detailed with score breakdowns), daily (delta with changes section), quick (top 3 only)
- **3 lifecycle hooks** — `pre-analysis` (URL validation, rate limit check), `post-analysis` (save report, webhook), `pre-daily` (load previous report for delta)
- **Core engine** — `scripts/lib/engine.js` (registry loading, scoring, ranking), `scanner.js` (GitHub API), `renderer.js` (report generation), `hooks.js` (lifecycle runner)
- **22 passing tests** — registry integrity (10), scoring engine (6), scanner (3), renderer (2), hooks (1)
- **Registry schema validator** — `tests/validate-registry.js` checks all 80 skills for required fields, valid enums, no duplicates
- **GitHub Actions CI** — Node 18, 20, 22 matrix testing with registry validation
- **Plugin manifest** — `plugin.json` for Claude Code plugin discovery
- **MCP configuration** — `.mcp.json` for MCP server integration
- **SKILL.md** — Core skill definition with trigger conditions and capabilities
- **Full documentation** — getting-started, architecture (with Mermaid diagrams), API reference, customization guide, skill schema reference
- **Community files** — CONTRIBUTING.md (with skill template + checklist), CODE_OF_CONDUCT.md, SECURITY.md, issue templates (bug, feature, skill request), PR template, CODEOWNERS
- **Developer tooling** — `.editorconfig`, `.nvmrc`, `.markdownlint.json`, `.vscode/launch.json` (4 configs)
- **Reference docs** — AGENTS.md (catalog with when-to-use), COMMANDS-QUICK-REF.md, TROUBLESHOOTING.md
