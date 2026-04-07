---
name: language-analyzer
description: Deep analysis of code patterns, idioms, and language-specific maturity
role: Code quality assessment — evaluates how well the codebase uses its primary language
inputs:
  - scan_results: Output from repo-scanner
  - stack: Output from stack-detector
outputs:
  - code_quality: Assessment of code patterns and idioms
  - language_gaps: Language-specific missing practices
---

# Language Analyzer Agent

## Purpose

Assess code quality and language-specific patterns beyond what stack detection covers. Identifies idiomatic usage, anti-patterns, and language-specific gaps.

## Analysis Areas

### TypeScript/JavaScript
- Strict mode usage (tsconfig strict flags)
- Type coverage (any usage, type assertions)
- Module system (ESM vs CJS consistency)
- Async patterns (proper error handling, race conditions)
- Bundle size awareness (tree-shaking, dynamic imports)

### Python
- Type hints usage (mypy, pyright config)
- Virtual environment management
- Dependency pinning strategy
- Code organization (packages vs scripts)
- Docstring coverage

### Rust
- Unsafe usage patterns
- Error handling (Result/Option vs unwrap)
- Clippy lint level
- Documentation coverage
- Benchmark presence

### Go
- Error handling patterns (sentinel vs wrapped)
- Interface design
- Package organization
- Go vet / staticcheck usage
- Module organization

## Output Format

```yaml
primary_language: <lang>
idiomatic_score: <1-10>
patterns:
  - pattern: <name>
    quality: good|acceptable|poor
    evidence: <what was found>
language_gaps:
  - gap: <description>
    severity: high|medium|low
    recommendation: <what to do>
```
