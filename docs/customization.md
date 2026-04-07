# Customization Guide

## Adding Custom Skills

1. Choose the appropriate category file in `skills/registry/`
2. Add a new entry following the exact schema:

```yaml
- name: my-custom-skill
  display: My Custom Skill
  description: One-line description
  category: testing
  stacks: [typescript, python, all]
  stages: [build, ship]
  complexity: beginner
  tags: [testing, quality]
  solves: The specific problem this addresses
  evidence_signals: [signal1, signal2]
  anti_signals: [already-covered-signal]
```

3. Run `npm run validate` to verify schema compliance

### Valid Values

**Complexity:** `beginner`, `intermediate`, `advanced`

**Stages:** `idea`, `setup`, `build`, `refactor`, `ship`, `maintain`

**Stacks:** `typescript`, `javascript`, `python`, `rust`, `go`, `ruby`, `java`, `kotlin`, `csharp`, `php`, `all`

## Adjusting Scoring Thresholds

Edit the constants in `scripts/lib/engine.js`:

```javascript
const MUST_HAVE_THRESHOLD = 42;   // Change to adjust must-have cutoff
const NICE_TO_HAVE_THRESHOLD = 30; // Change to adjust nice-to-have cutoff
const MAX_SKILLS = 5;              // Change to adjust max recommendations
```

## Creating Custom Templates

Add a new `.md` file to `templates/` using template variables:

- `{{repo_name}}` — Repository name
- `{{date}}` — Analysis date
- `{{stack_summary}}` — Detected stack
- `{{stage}}` — Lifecycle stage
- `{{#each must_have_skills}}` — Loop over must-have skills
- `{{#each nice_to_have_skills}}` — Loop over nice-to-have skills

## Adding New Categories

1. Create a new `.md` file in `skills/registry/` (e.g., `mobile.md`)
2. Add YAML frontmatter with `category`, `description`, `count`
3. Add 8 skills following the schema
4. Update `skills/registry/README.md` with the new category
5. Run `npm run validate`

## Custom Hooks

Create a `.js` file in `hooks/`:

```javascript
module.exports = async function myHook(context) {
  // context.repoUrl, context.report, context.recommendations
  console.log('My custom hook running!');
  return context;
};
```

Available hook names: `pre-analysis`, `post-analysis`, `pre-daily`

## Environment Variables

| Variable | Purpose |
|----------|---------|
| `GITHUB_TOKEN` | Higher GitHub API rate limits |
| `PORT` | API server port (default: 3456) |
| `WEBHOOK_URL` | Post-analysis webhook URL |
