---

title: DSA & LeetCode Notes
description: Pattern-based problem log, invariant templates, and time/space complexity analysis.
---

## Pattern Index

- **Arrays & Hashing** — Frequency maps, prefix sums, bucket sort
- **Two Pointers & Sliding Window** — Fixed/dynamic window invariants
- **Binary Search** — Search space monotonicity (`lo`, `hi`, `mid`)
- **Trees & Tries** — Recursive DFS, iterative BFS, prefix trees
- **Graphs** — BFS/DFS, Dijkstra, Topological Sort, Union-Find
- **Heaps & Intervals** — Top-K, merge intervals, sweep line
- **Dynamic Programming & Backtracking** — State definition, transitions, memoization

---

## Problem Note Template

Copy this template into `src/content/docs/dsa/<pattern>-<problem>.md`:

```markdown
---

title: "LC ### — Problem Name"
description: Pattern, invariant, and complexity breakdown.
---

- **Link**: [LeetCode ###](https://leetcode.com/problems/...)
- **Pattern**: Sliding Window / Graph BFS / DP
- **Difficulty**: Medium
- **Status**: Solved / Needs Re-solve (3d)

## Key Invariant / Intuition

Explain the core insight in 2–3 sentences. Why does brute force fail and what property unlocks the optimal solution?

## Complexity

- **Time**: `O(n log n)` — explain dominant term
- **Space**: `O(n)` — auxiliary structures

## Edge Cases

- Empty input / single element
- Duplicates / negative values / integer overflow

## Clean Implementation

\`\`\`python
def solve(nums: list[int]) -> int:
...
\`\`\`
```
