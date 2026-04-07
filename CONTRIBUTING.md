# Contributing to repo-skill-advisor

Thanks for your interest in improving the skill recommendation engine. Here's how to contribute.

## Development Setup

```bash
git clone https://github.com/naimkatiman/repo-skill-advisor.git
cd repo-skill-advisor
npm install
npm test        # should see 22 passing
npm run validate # should see 80 skills, 0 errors
```

## How to Add a New Skill

1. Pick the right category file in `skills/registry/`
2. Add a new entry following the schema:

```yaml
- name: my-new-skill
  display: My New Skill
  description: One-line description of what it does
  category: testing
  stacks: [typescript, python]
  stages: [build, ship]
  complexity: beginner
  tags: [testing, quality]
  solves: What specific problem this skill addresses
  evidence_signals: [what repo signals indicate this is needed]
  anti_signals: [what repo signals indicate this is NOT needed]
```

3. Run `npm run validate` to check schema compliance
4. Run `npm test` to verify nothing broke
5. Open a PR

### Skill Quality Checklist

- [ ] `solves` describes a real, specific problem
- [ ] `evidence_signals` are detectable from repo structure
- [ ] `anti_signals` correctly identify when the skill is already covered
- [ ] `complexity` is honest (don't label advanced skills as beginner)
- [ ] No overlap with existing skills in the same category

## How to Add a New Agent

1. Create a new `.md` file in `agents/`
2. Use YAML frontmatter for metadata (name, description, role, inputs, outputs)
3. Document the agent's behavior, analysis areas, and output format
4. Reference it in `CLAUDE.md` if it changes the pipeline

## How to Add a New Command

1. Create a new `.md` file in `.claude/commands/`
2. Include YAML frontmatter with name, description, and arguments
3. Reference the analysis pipeline and templates
4. Add it to the README commands table

## Code Style

- All agent files: YAML frontmatter + markdown body
- All skill entries: consistent schema (see above)
- All JavaScript: Node.js CommonJS, no transpilation
- Keep functions small and testable

## Pull Request Process

1. Fork the repo and create a branch
2. Make your changes
3. Run `npm test && npm run validate`
4. Open a PR with a clear description
5. Wait for CI to pass

## Reporting Issues

- Use the issue templates for bug reports, feature requests, or skill requests
- Include repo evidence when suggesting new skills
