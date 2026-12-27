---

title: Flagship Projects & RFCs
description: Architecture RFCs and links to the two flagship portfolio repositories.
---

This section tracks the design RFCs, benchmarks, and post-mortems for the two flagship engineering projects built during Phases 2 and 3.

## Portfolio Repositories

### 1. Low-Latency Vector & Embedding Retrieval Engine (Phase 2)

- **Repository**: `https://github.com/fede2000rico/vector-retrieval-engine` _(placeholder — update URL once created)_
- **Goal**: Sub-10ms `p99` approximate nearest-neighbor (ANN) search over millions of dense embeddings with hybrid metadata filtering.
- **Core Stack**: HNSW/IVF index, SIMD distance kernels, gRPC serving, Prometheus metrics, reproducible `recall@10` vs QPS benchmarks.

### 2. Cloud-Native MLOps & Kubernetes Platform (Phase 3)

- **Repository**: `https://github.com/fede2000rico/mlops-k8s-platform` _(placeholder — update URL once created)_
- **Goal**: End-to-end Kubernetes platform for model packaging, canary rollouts, autoscaling, and observability.
- **Core Stack**: Kubernetes (`kind`/`k3d`), Helm/Kustomize, KServe/Triton, Prometheus + Grafana, OpenTelemetry, GitOps CI/CD.

---

## RFC Stub Template

```markdown
---

title: "RFC-00X: Title"
description: Problem statement, design options, and chosen architecture.
---

- **Status**: Draft / Accepted / Implemented
- **Target Repo**: [repo-name](https://github.com/fede2000rico/...)

## Context & Goals

Why are we building this, and what are the measurable SLOs?

## Architecture & Alternatives Considered

Compare 2–3 approaches and justify the chosen trade-offs.

## Benchmarks & Verification Plan

How correctness, latency, and reliability will be validated.
```
