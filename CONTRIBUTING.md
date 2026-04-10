# Contributing to repo-skill-advisor

Thanks for your interest in improving the skill recommendation engine.

## Table of Contents

- [Development Setup](#development-setup)
- [Contributing Skills](#contributing-skills)
- [Contributing Agents](#contributing-agents)
- [Contributing Commands](#contributing-commands)
- [Code Style](#code-style)
- [Pull Request Process](#pull-request-process)

---

## Development Setup

```bash
# 1. Fork and clone
git clone https://github.com/YOUR_USERNAME/repo-skill-advisor.git
cd repo-skill-advisor

# 2. Install dependencies
npm install

# 3. Verify everything works
npm test          # 22 tests should pass
npm run validate  # 80 skills, 0 errors

# 4. (Optional) Start the API server
npm run serve
```

---

## Contributing Skills

Skills are the core of the registry. Each category file in `skills/registry/` contains 8 skills.

### Skill Template

```yaml
- name: kebab-case-identifier
  display: Human-Readable Display Name
  description: One-line description of what this skill does
  category: category-slug
  stacks: [typescript, python, all]
  stages: [setup, build, ship]
  complexity: beginner | intermediate | advanced
  tags: [primary-tag, secondary-tag]
  solves: What specific problem this skill addresses
  evidence_signals: [repo signal that indicates this is needed]
  anti_signals: [repo signal that indicates this is already covered]
```

### Valid Values

| Field | Valid Values |
|-------|-------------|
| `category` | `testing`, `ci-cd`, `code-quality`, `documentation`, `security`, `deployment`, `monitoring`, `architecture`, `developer-experience`, `data` |
| `complexity` | `beginner`, `intermediate`, `advanced` |
| `stages` | `idea`, `setup`, `build`, `refactor`, `ship`, `maintain` |
| `stacks` | `typescript`, `javascript`, `python`, `rust`, `go`, `ruby`, `java`, `kotlin`, `csharp`, `php`, `all` |

### Skill Quality Checklist

Before submitting a skill PR:

- [ ] `name` is unique across the entire registry (run `npm run validate`)
- [ ] `solves` describes a specific, real problem — not vague "improve quality"
- [ ] `evidence_signals` are detectable from repo structure (files, configs, directories)
- [ ] `anti_signals` correctly identify when the skill is already covered
- [ ] `complexity` is honest — don't label advanced skills as beginner
- [ ] No significant overlap with existing skills in the same category
- [ ] `description` is one line, clear, actionable

### Skill Adaptation Policy

- **First-party skills** are maintained by the repo-skill-advisor team
- **Community skills** are welcome via PR — they go through the same validation
- Skills that overlap with existing entries should demonstrate a sharp difference in use case
- Skills without evidence signals will be rejected — every skill must be detectable

---

## Contributing Agents

Agents are analysis modules in the pipeline. Each is a markdown file with YAML frontmatter.

### Agent Template

```yaml
# agents/my-agent.md
---
name: my-agent
description: Clear description of what this agent does
role: Where it fits in the pipeline
inputs:
  - input_name: Description of input
outputs:
  - output_name: Description of output
---

# My Agent

## Purpose
What this agent does and why.

## Behavior
Step-by-step description of analysis process.

## Output Format
```yaml
field: value
```
```

### Agent Requirements

- [ ] YAML frontmatter with `name`, `description`, `role`, `inputs`, `outputs`
- [ ] `name` in frontmatter matches the filename (without `.md`)
- [ ] Clear pipeline position documented (what feeds it, what it feeds)
- [ ] Output format documented with example
- [ ] Added to `AGENTS.md` catalog table
- [ ] Referenced in `CLAUDE.md` if it changes the pipeline order

---

## Contributing Commands

Commands are slash commands in `.claude/commands/`.

### Command Template

```yaml
# .claude/commands/my-command.md
---
name: my-command
description: What this command does
arguments:
  - name: arg_name
    description: Description
    required: true
---

Instructions for Claude to execute this command.
Reference the analysis pipeline, agents, rules, and templates.
```

### Command Requirements

- [ ] YAML frontmatter with `name`, `description`, `arguments`
- [ ] References the correct template from `templates/`
- [ ] Follows the scoring rules from `rules/scoring.md`
- [ ] Added to COMMANDS-QUICK-REF.md
- [ ] Added to README commands table

---

## Code Style

| Type | Convention |
|------|-----------|
| Agent files | YAML frontmatter + markdown body |
| Skill entries | Consistent schema per `docs/skill-schema.md` |
| JavaScript | Node.js CommonJS, no transpilation, no TypeScript |
| Functions | Small, testable, single responsibility |
| Naming | kebab-case for files, camelCase for JS variables |
| Indentation | 2 spaces (enforced by `.editorconfig`) |
| Line endings | LF (enforced by `.editorconfig`) |
| Commits | Conventional format: `<type>: <description>` |

### Commit Types

| Type | When |
|------|------|
| `feat` | New skill, agent, command, or feature |
| `fix` | Bug fix |
| `docs` | Documentation only |
| `test` | Test additions or fixes |
| `refactor` | Code restructuring without behavior change |
| `chore` | Build, CI, dependency updates |

---

## Pull Request Process

1. **Fork** the repo and create a branch (`feat/my-skill`, `fix/scoring-bug`)
2. **Make changes** following the conventions above
3. **Validate**:
   ```bash
   npm test          # all 22 tests pass
   npm run validate  # registry schema valid
   ```
4. **Commit** with conventional format: `feat: add playwright-setup skill to testing`
5. **Open PR** using the [PR template](.github/PULL_REQUEST_TEMPLATE.md)
6. **Wait for CI** — tests must pass on Node 18, 20, and 22

> **Important:** If you're adding a skill, the PR title should include the skill name and category. Example: `feat: add playwright-setup skill to testing category`

---

## Reporting Issues

Use the [issue templates](https://github.com/naimkatiman/repo-skill-advisor/issues/new/choose):

- **Bug Report** — something isn't working correctly
- **Feature Request** — suggest an improvement
- **Skill Request** — request a new skill for the registry
