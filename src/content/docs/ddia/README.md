---

title: DDIA Chapter Summaries
description: Structured notes and trade-off matrices from Designing Data-Intensive Applications.
---

Notes from _Designing Data-Intensive Applications_ (Martin Kleppmann), focused on architectural trade-offs relevant to Google L4 and Apple Search/ML Infrastructure interviews.

## Reading Progress

- [ ] **Part I — Foundations of Data Systems** (Ch. 1–4, Weeks 1–4)
- [ ] **Part II — Distributed Data** (Ch. 5–9, Weeks 5–9)
- [ ] **Part III — Derived Data** (Ch. 10–12, Weeks 10–12)

---

## Chapter Summary Template

Copy this template into `src/content/docs/ddia/ch-XX-<slug>.md`:

```markdown
---

title: "Ch. X — Chapter Title"
description: Core concepts, trade-offs, and interview takeaways.
---

## Core Concepts

- **Concept 1**: Concise definition and why it matters.
- **Concept 2**: Mechanism and failure modes.

## Key Trade-Offs

| Dimension     | Option A | Option B | When to Choose                                                 |
| ------------- | -------- | -------- | -------------------------------------------------------------- |
| Read vs Write | B-Tree   | LSM-Tree | Write-heavy ingestion → LSM; predictable read latency → B-Tree |

## Interview Takeaways

- How this applies to distributed search, vector indexing, or ML feature pipelines.
```
