# Skill Schema Reference

Every skill in the registry must follow this exact schema.

## Schema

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
  evidence_signals: [signal that indicates this skill is needed]
  anti_signals: [signal that indicates this skill is NOT needed]
```

## Field Reference

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `name` | string | Yes | Unique kebab-case identifier |
| `display` | string | Yes | Human-readable name |
| `description` | string | Yes | One-line description |
| `category` | string | Yes | Must match a valid category |
| `stacks` | string[] | Yes | Technology stacks this applies to |
| `stages` | string[] | Yes | Lifecycle stages this fits |
| `complexity` | string | Yes | beginner, intermediate, or advanced |
| `tags` | string[] | No | Searchable tags |
| `solves` | string | Yes | The problem this skill addresses |
| `evidence_signals` | string[] | No | Repo signals that indicate need |
| `anti_signals` | string[] | No | Repo signals that indicate already covered |

## Examples

### Good Skill Entry

```yaml
- name: unit-testing-setup
  display: Unit Testing Setup
  description: Configure and write unit tests for core business logic
  category: testing
  stacks: [all]
  stages: [setup, build]
  complexity: beginner
  tags: [testing, quality, foundation]
  solves: No tests exist — bugs ship undetected
  evidence_signals: [no test files, no test scripts in package.json, no test config]
  anti_signals: [jest.config exists, pytest.ini exists, test/ directory with files]
```

**Why it's good:**
- `solves` is specific and describes the actual pain
- `evidence_signals` are detectable from repo structure
- `anti_signals` correctly identify when it's already covered
- `complexity` is honest (beginners can set up basic tests)

### Bad Skill Entry

```yaml
- name: testing
  display: Testing
  description: Add tests
  category: testing
  stacks: [all]
  stages: [build]
  complexity: beginner
  solves: Improve code quality
```

**Why it's bad:**
- `name` too generic (not unique enough)
- `description` too vague
- `solves` is not a specific problem
- Missing `evidence_signals` and `anti_signals`
- Missing `tags`

## Validation

Run schema validation:

```bash
npm run validate
```

This checks all required fields, valid enums, and duplicate names.
