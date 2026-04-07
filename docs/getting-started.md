# Getting Started

## Prerequisites

- Node.js 18 or higher
- Claude Code installed
- A GitHub account (for API access)

## Installation

```bash
git clone https://github.com/naimkatiman/repo-skill-advisor.git
cd repo-skill-advisor
npm install
```

## Configuration

```bash
cp .env.example .env
```

Edit `.env` and add your GitHub token (optional but recommended for higher API rate limits):

```
GITHUB_TOKEN=ghp_your_token_here
```

## Your First Analysis

### Using Claude Code Commands

```
/analyze https://github.com/user/repo
```

This runs the full 6-step pipeline and produces a detailed report with scored skill recommendations.

### Using the CLI

```bash
node scripts/analyze.js https://github.com/user/repo
```

### Using the API

```bash
npm run serve
curl -X POST http://localhost:3456/api/v1/analyze \
  -H 'Content-Type: application/json' \
  -d '{"url":"https://github.com/user/repo"}'
```

## Understanding the Output

### Scoring

Each skill is scored on 6 axes (0-10 each):

| Axis | Question it answers |
|------|-------------------|
| Direct Fit | Does this match the repo's stack? |
| Immediate Usefulness | Can they use it right now? |
| Time Saved | How much time does it save? |
| Mistake Reduction | Does it prevent errors? |
| Beginner-Friendliness | Can a beginner apply it? |
| Stage Fit | Does it fit the repo's maturity? |

### Thresholds

- **>= 42/60** — Must-have: high confidence, start now
- **>= 30/60** — Nice-to-have: valuable but not urgent
- **< 30/60** — Skip: not worth it at this stage

### Report Sections

1. **One-line verdict** — The single most important finding
2. **Project snapshot** — Stack, stage, gaps at a glance
3. **Must-have skills** — With full scoring breakdown
4. **Nice-to-have skills** — Lower priority recommendations
5. **Skip for now** — Skills that don't qualify yet
6. **Next best action** — One concrete step
