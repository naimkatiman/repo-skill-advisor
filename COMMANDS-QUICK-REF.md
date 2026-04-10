# Commands Quick Reference

## Slash Commands

| Command | Arguments | Description | Template |
|---------|-----------|-------------|----------|
| `/analyze` | `<repo-url>` | Full 6-step analysis with scored skill recommendations | `full-report.md` |
| `/daily` | `<repo-url>` | Daily delta report — what changed, what to add/remove | `daily-report.md` |
| `/quick` | `<repo-url>` | Fast 30-second scan, returns top 3 skills only | `quick-report.md` |
| `/compare` | `<url1> <url2>` | Side-by-side skill gap comparison of two repos | `full-report.md` x2 |
| `/recommend` | `<category>` | Browse skill registry by category | Direct output |

## CLI Scripts

| Script | Usage | Description |
|--------|-------|-------------|
| `analyze.js` | `node scripts/analyze.js <url>` | Full analysis CLI |
| `daily.js` | `node scripts/daily.js <url>` | Daily delta CLI |
| `server.js` | `node scripts/server.js` | Start Express API server |

## npm Scripts

| Command | Description |
|---------|-------------|
| `npm run analyze` | Alias for `node scripts/analyze.js` |
| `npm run daily` | Alias for `node scripts/daily.js` |
| `npm run serve` | Start API server on port 3456 |
| `npm start` | Same as `npm run serve` |
| `npm test` | Run all 22 tests |
| `npm run validate` | Validate registry schema |

## API Endpoints

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| `GET` | `/health` | — | Health check |
| `GET` | `/api/v1/registry` | — | List categories |
| `GET` | `/api/v1/registry/:cat` | — | List skills in category |
| `POST` | `/api/v1/analyze` | `{ "url": "..." }` | Full analysis |
| `POST` | `/api/v1/quick` | `{ "url": "..." }` | Quick scan (top 3) |

## Valid Categories

`testing` | `ci-cd` | `code-quality` | `documentation` | `security` | `deployment` | `monitoring` | `architecture` | `developer-experience` | `data`
