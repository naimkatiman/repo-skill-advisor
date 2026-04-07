# API Reference

The repo-skill-advisor API runs on Express (default port 3456).

## Start the Server

```bash
npm run serve
# or
PORT=8080 node scripts/server.js
```

## Endpoints

### `GET /health`

Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "service": "repo-skill-advisor",
  "version": "1.0.0",
  "timestamp": "2026-04-07T12:00:00.000Z"
}
```

### `GET /api/v1/registry`

List all skill categories.

**Response:**
```json
{
  "total_categories": 10,
  "total_skills": 80,
  "categories": [
    { "name": "testing", "endpoint": "/api/v1/registry/testing" },
    { "name": "ci-cd", "endpoint": "/api/v1/registry/ci-cd" }
  ]
}
```

### `GET /api/v1/registry/:category`

List all skills in a category.

**Response:**
```json
{
  "category": "testing",
  "count": 8,
  "skills": [
    {
      "name": "unit-testing-setup",
      "display": "Unit Testing Setup",
      "description": "Configure and write unit tests for core business logic",
      "category": "testing",
      "complexity": "beginner",
      "stacks": ["all"],
      "stages": ["setup", "build"],
      "solves": "No tests exist — bugs ship undetected"
    }
  ]
}
```

**Error (404):**
```json
{ "error": "Category 'invalid' not found" }
```

### `POST /api/v1/analyze`

Full repo analysis with skill recommendations.

**Request:**
```json
{ "url": "https://github.com/user/repo" }
```

**Response:**
```json
{
  "repo": "https://github.com/user/repo",
  "date": "2026-04-07",
  "stack": {
    "primary_language": "typescript",
    "frameworks": ["next.js"],
    "stage": "build",
    "maturity": 5
  },
  "gaps": [
    { "capability": "Testing", "severity": "critical", "baseline": "universal" }
  ],
  "existing": [
    { "capability": "README", "quality": "present" }
  ],
  "recommendations": {
    "mustHave": [],
    "niceToHave": [],
    "skipped": []
  }
}
```

### `POST /api/v1/quick`

Quick scan returning top 3 skills.

**Request:**
```json
{ "url": "https://github.com/user/repo" }
```

**Response:**
```json
{
  "repo": "https://github.com/user/repo",
  "stack": "typescript / next.js",
  "stage": "build",
  "top3": [
    {
      "name": "unit-testing-setup",
      "display": "Unit Testing Setup",
      "score": { "total": 48 }
    }
  ]
}
```

## Error Handling

| Status | Meaning |
|--------|---------|
| 200 | Success |
| 400 | Bad request (missing URL) |
| 404 | Category not found |
| 500 | Analysis failed |
