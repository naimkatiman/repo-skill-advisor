# Troubleshooting

## Common Issues

### GitHub API rate limit exceeded

**Symptom:** `Warning: GitHub API rate limit may be exceeded`

**Fix:** Set `GITHUB_TOKEN` in your `.env` file:

```bash
cp .env.example .env
# Edit .env and add: GITHUB_TOKEN=ghp_your_token_here
```

Unauthenticated requests are limited to 60/hour. With a token, you get 5,000/hour.

---

### `Cannot find module 'express'`

**Symptom:** Server fails to start with module not found error.

**Fix:** Run `npm install` in the project root:

```bash
cd repo-skill-advisor
npm install
```

---

### Empty or partial scan results

**Symptom:** Analysis returns few or no recommendations.

**Cause:** GitHub API returned incomplete data (rate limiting, private repo, network issue).

**Fix:**
1. Set `GITHUB_TOKEN` in `.env` for authenticated access
2. For private repos, ensure the token has `repo` scope
3. Check internet connectivity

---

### Registry validation fails

**Symptom:** `npm run validate` reports errors.

**Fix:** Check the specific error message:
- **Missing field** — Add the required field to the skill entry
- **Invalid complexity** — Must be `beginner`, `intermediate`, or `advanced`
- **Invalid stage** — Must be one of: `idea`, `setup`, `build`, `refactor`, `ship`, `maintain`
- **Duplicate name** — Each skill must have a unique `name` field

---

### Tests fail after modifying registry

**Symptom:** `npm test` reports failures after adding or removing skills.

**Fix:** Ensure:
- Total skill count is exactly 80 (or update the test expectation)
- Each category has exactly 8 skills
- No duplicate skill names across categories
- All required fields are present

---

### API server port already in use

**Symptom:** `Error: listen EADDRINUSE :::3456`

**Fix:** Change the port:

```bash
PORT=4000 npm run serve
```

Or kill the existing process using port 3456.

---

### Slash commands not found in Claude Code

**Symptom:** `/analyze` doesn't trigger the command.

**Fix:** Ensure the repo is in your Claude Code workspace. The `.claude/commands/` directory must be accessible. Try restarting Claude Code.

---

## Getting Help

- [Open an issue](https://github.com/naimkatiman/repo-skill-advisor/issues/new/choose)
- Check [docs/getting-started.md](docs/getting-started.md) for setup instructions
- Check [docs/customization.md](docs/customization.md) for configuration options
