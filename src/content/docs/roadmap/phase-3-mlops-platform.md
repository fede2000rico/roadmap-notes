---

title: "Phase 3: Cloud-Native MLOps & K8s Platform (Weeks 9–12)"
description: Build a Kubernetes-native ML training/serving platform and complete DDIA Part II & III (Consensus & Derived Data).
sidebar:
  order: 3
---

## Objectives

- Build a **Cloud-Native MLOps / Kubernetes Platform** featuring automated model packaging, canary rollouts, autoscaling, and observability.
- Complete **DDIA Chapters 9–12** (Consistency & Consensus, Batch Processing, Stream Processing, Future of Data Systems).
- Maintain DSA sharpness via 4–6 timed problems per week across all patterns.

## Weekly Breakdown

| Week        | Project Milestone                                                                | DSA & DDIA Focus                                                |
| ----------- | -------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| **Week 9**  | Local K8s cluster (kind/k3d), Helm/Kustomize base & model registry integration   | DSA: Graph & Heap refresh · DDIA Ch. 9 (Consensus, Raft/Paxos)  |
| **Week 10** | Inference serving (KServe/Triton or FastAPI+ONNX), HPA & GPU/CPU resource quotas | DSA: DP & Greedy refresh · DDIA Ch. 10 (Batch Processing)       |
| **Week 11** | Prometheus/Grafana dashboards, OpenTelemetry tracing & drift/latency alerts      | DSA: Timed company-style sets · DDIA Ch. 11 (Stream Processing) |
| **Week 12** | GitOps CI/CD pipeline, canary traffic split & end-to-end demo                    | DSA: Hard problem walkthroughs · DDIA Ch. 12 (Derived Data)     |

## Exit Criteria

- [ ] Working K8s MLOps repo with one-command local spin-up and observability dashboards.
- [ ] All 12 chapters of DDIA summarized in `ddia/`.
- [ ] 100+ total DSA problems solved with >80% timed pass rate on mediums.
