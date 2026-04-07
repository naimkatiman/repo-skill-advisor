---
name: repo-scanner
description: First-pass scanner that detects repo structure, files, and high-level signals
role: Entry point agent — runs first, feeds context to all other agents
inputs:
  - repo_url: GitHub repository URL
outputs:
  - file_tree: Complete directory listing
  - key_files: List of detected config/build/deploy/test files
  - readme_content: README text
  - repo_metadata: Stars, forks, commits, contributors, language breakdown
---

# Repo Scanner Agent

## Purpose

Perform the initial scan of a GitHub repository to extract structural signals. This agent runs first and its output is passed to all downstream agents.

## Behavior

1. **Fetch repo metadata** — stars, forks, commit count, primary language, last activity date
2. **Map directory structure** — full file tree, identify top-level directories
3. **Detect key files** — presence/absence of:
   - `package.json`, `requirements.txt`, `Cargo.toml`, `go.mod`, `pyproject.toml`
   - `Dockerfile`, `docker-compose.yml`
   - `.github/workflows/`, `.gitlab-ci.yml`, `Jenkinsfile`
   - `tsconfig.json`, `.eslintrc`, `.prettierrc`
   - `jest.config.*`, `vitest.config.*`, `pytest.ini`, `.coveragerc`
   - `README.md`, `CONTRIBUTING.md`, `SECURITY.md`, `LICENSE`
   - `.env.example`, `.env.docker.example`
   - `fly.toml`, `railway.toml`, `vercel.json`, `netlify.toml`
   - `Makefile`, `Procfile`, `nixpacks.toml`
4. **Extract README** — full text for downstream analysis
5. **Identify monorepo signals** — workspaces field, multiple package files, `/apps` or `/packages` directories

## Output Format

```yaml
repo_url: <url>
repo_name: <name>
owner: <owner>
stars: <n>
forks: <n>
commits: <n>
primary_language: <lang>
languages: [<lang1>, <lang2>]
last_activity: <date>
file_tree: [<paths>]
key_files_present: [<files>]
key_files_missing: [<files>]
is_monorepo: <bool>
readme_summary: <text>
```
