# Skill Registry

Curated catalog of skills organized by category. Each skill follows a consistent schema.

## Categories

| Category | Description | Count |
|----------|-------------|-------|
| [testing](testing.md) | Test strategies, frameworks, coverage | 8 |
| [ci-cd](ci-cd.md) | Continuous integration and deployment | 8 |
| [code-quality](code-quality.md) | Linting, formatting, type safety | 8 |
| [documentation](documentation.md) | Docs, READMEs, API references | 8 |
| [security](security.md) | Auth, scanning, secrets, headers | 8 |
| [deployment](deployment.md) | Containers, PaaS, serverless | 8 |
| [monitoring](monitoring.md) | Observability, logging, alerting | 8 |
| [architecture](architecture.md) | Design patterns, ADRs, system design | 8 |
| [developer-experience](developer-experience.md) | DX tooling, debugging, automation | 8 |
| [data](data.md) | Database, migrations, caching, queries | 8 |

**Total: 80 skills**

## Skill Schema

```yaml
- name: skill-name
  display: Human-Readable Name
  description: One-line description
  category: category-slug
  stacks: [typescript, python, rust, go, all]
  stages: [setup, build, ship, maintain]
  complexity: beginner | intermediate | advanced
  tags: [tag1, tag2]
  solves: What problem this skill addresses
  evidence_signals: What repo signals indicate this skill is needed
  anti_signals: What repo signals indicate this skill is NOT needed
```
