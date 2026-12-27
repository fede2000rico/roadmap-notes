---

title: "Phase 2: Vector & Embedding Retrieval Engine (Weeks 5–8)"
description: Build a low-latency vector retrieval service while advancing DSA (DP, Backtracking) and DDIA Part II (Distributed Data).
sidebar:
  order: 2
---

## Objectives

- Design and implement a **Low-Latency Vector & Embedding Retrieval Engine** (ANN indexing with HNSW/IVF, quantization trade-offs, gRPC/HTTP serving, latency benchmarking).
- Advance DSA into Dynamic Programming, Backtracking, and Intervals.
- Complete **DDIA Chapters 5–8** (Replication, Partitioning, Transactions, Trouble with Distributed Systems).

## Weekly Breakdown

| Week       | Project Milestone                                                             | DSA & DDIA Focus                                         |
| ---------- | ----------------------------------------------------------------------------- | -------------------------------------------------------- |
| **Week 5** | Core vector index & distance kernels (cosine/L2, SIMD/quantization)           | DSA: Backtracking & Intervals · DDIA Ch. 5 (Replication) |
| **Week 6** | HNSW graph construction, persistence & mmap/snapshot loading                  | DSA: 1D Dynamic Programming · DDIA Ch. 6 (Partitioning)  |
| **Week 7** | gRPC serving layer, batching, filtering & hybrid BM25+vector scoring          | DSA: 2D Dynamic Programming · DDIA Ch. 7 (Transactions)  |
| **Week 8** | Load testing (`p50`/`p95`/`p99`), recall@k benchmarks & architecture write-up | DSA: Mixed timed sets · DDIA Ch. 8 (Distributed Systems) |

## Exit Criteria

- [ ] Public repository with reproducible benchmarks (QPS, recall@10, `p99` latency).
- [ ] Architecture RFC linked in `projects/`.
- [ ] DDIA Chapters 5–8 summarized (leaderless replication, consistent hashing, isolation levels, consensus motivation).
