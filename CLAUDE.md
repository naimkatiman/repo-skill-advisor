# Repo Skill Advisor

A precision skill recommendation engine for GitHub repositories. Analyzes any repo and returns only high-value, repo-specific skill recommendations.

## Project Structure

```
repo-skill-advisor/
├── agents/           # 7 specialized analysis agents
├── skills/registry/  # Curated skill catalog (10 categories, 80+ skills)
├── hooks/            # Lifecycle automation (pre/post analysis)
├── rules/            # Scoring, output format, analysis standards
├── scripts/          # Install, analyze, schedule automation
├── templates/        # Report templates (daily, full, quick)
├── tests/            # Validation suite
├── docs/             # Guides and references
├── .claude/          # Claude Code native config
│   ├── skills/       # Core SKILL.md
│   └── commands/     # Slash commands (/analyze, /daily, /compare, /recommend)
└── .mcp.json         # MCP server config
```

## Core Commands

- `/analyze <repo-url>` -- Full repo analysis with skill recommendations
- `/daily <repo-url>` -- Daily delta report (what changed, what to add/remove)
- `/compare <repo1> <repo2>` -- Side-by-side skill gap comparison
- `/recommend <category>` -- Browse skill registry by category
- `/quick <repo-url>` -- Fast 30-second scan, top 3 skills only

## How It Works

1. **Scan** -- Agents inspect repo structure, configs, workflows, and code patterns
2. **Detect** -- Stack detector identifies languages, frameworks, tools, and maturity
3. **Analyze** -- Gap analyzer finds missing capabilities against best-practice baselines
4. **Match** -- Skill matcher scores registry skills against detected gaps
5. **Rank** -- Scoring rules filter to top 5 max, split must-have vs nice-to-have
6. **Report** -- Generator produces structured output per template

## Agent Delegation

When spawning subagents, always:
- Pass the target repo URL and detected stack context
- Use `repo-scanner` first, then fan out to parallel agents
- Merge results through `report-generator` as the final step

## Scoring Rules

Skills are scored on 6 axes (see `rules/scoring.md`):
- Direct fit (0-10)
- Immediate usefulness (0-10)
- Time saved (0-10)
- Mistake reduction (0-10)
- Beginner-friendliness (0-10)
- Stage fit (0-10)

Threshold: score >= 42/60 for must-have, >= 30/60 for nice-to-have, else skip.

## Testing

```bash
node tests/run-all.js
```

## Technical Requirements

- All agent files: YAML frontmatter + markdown body
- All skill registry entries: consistent schema (see `skills/registry/README.md`)
- All reports: follow template structure exactly
- Never recommend more than 5 skills
- Never pad recommendations
- Always cite repo evidence for each recommendation
