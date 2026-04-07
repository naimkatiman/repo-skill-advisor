---
name: compare
description: Side-by-side skill gap comparison of two repos
arguments:
  - name: repos
    description: "Two GitHub repo URLs separated by space"
    required: true
---

Compare two GitHub repositories side-by-side for skill gaps.

Parse $ARGUMENTS to extract two repository URLs.

For each repo:
1. Run the full analysis pipeline (scan → detect → analyze → match → rank)
2. Generate a full skill assessment

Then produce a comparison:

## Comparison Output

### Side-by-side snapshot
| Aspect | Repo A | Repo B |
|--------|--------|--------|
| Stage | ... | ... |
| Stack | ... | ... |
| Top gap | ... | ... |
| Maturity | ... | ... |

### Skills Repo A needs that Repo B has
List capabilities present in B but missing from A.

### Skills Repo B needs that Repo A has
List capabilities present in A but missing from B.

### Shared gaps
Skills both repos need.

### Recommendations
- For Repo A: top 3 skills
- For Repo B: top 3 skills

Rules:
- Maximum 3 skills per repo in comparison mode
- Focus on differences, not similarities
- Be direct about which repo is more mature
