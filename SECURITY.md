# Security Policy

## Scope

repo-skill-advisor is a Claude Code plugin that analyzes GitHub repositories. It:

- **Reads** public repository data via GitHub API
- **Does not** store user data persistently (reports saved locally only)
- **Does not** transmit data to external services (unless `WEBHOOK_URL` is explicitly configured)
- **Does not** modify target repositories

## Supported Versions

| Version | Supported |
|---------|-----------|
| 1.x     | Yes       |

## Reporting a Vulnerability

If you discover a security vulnerability, please report it responsibly:

1. **Do not** open a public issue
2. Email the maintainer or use GitHub's private vulnerability reporting
3. Include: description, steps to reproduce, potential impact

We will acknowledge receipt within 48 hours and provide a fix timeline within 7 days.

## Security Considerations

### GitHub Token

- Store `GITHUB_TOKEN` in `.env` (never commit it)
- `.env` is in `.gitignore` by default
- Token is only used for GitHub API rate limit increases

### Webhook URL

- `WEBHOOK_URL` is optional and only used if explicitly set
- Reports sent to webhook are truncated to 2000 characters
- Use HTTPS endpoints only
