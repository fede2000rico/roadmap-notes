---

title: System Design Whiteboard Cases
description: Six classic large-scale system design architectures with Excalidraw diagrams and capacity math.
---

Structured walkthroughs for the 6 core whiteboard cases practiced in Phase 4, each paired with an Excalidraw diagram.

## The 6 Classic Cases

| #   | System                            | Key Focus Areas                                                 | Excalidraw |
| --- | --------------------------------- | --------------------------------------------------------------- | ---------- |
| 1   | **Distributed Cache / KV Store**  | Consistent hashing, replication, eviction (LRU/LFU), hot keys   | _TBD_      |
| 2   | **URL Shortener & Rate Limiter**  | Token bucket / sliding window, Redis atomicity, ID generation   | _TBD_      |
| 3   | **Web Crawler & Search Index**    | Frontier scheduling, inverted index, sharding, ranking pipeline | _TBD_      |
| 4   | **News Feed / Real-Time Pub-Sub** | Fan-out on write vs read, Kafka partitioning, backpressure      | _TBD_      |
| 5   | **ML Inference & Feature Store**  | Online/offline parity, dynamic batching, GPU autoscaling, drift | _TBD_      |
| 6   | **Real-Time Analytics / Metrics** | Time-series ingestion, LSM/columnar storage, rollups, alerting  | _TBD_      |

---

## Case Study Template

Copy this template into `src/content/docs/system-design/case-XX-<slug>.md`:

```markdown
---

title: "Case X — System Name"
description: Requirements, capacity estimation, architecture, and bottlenecks.
---

- **Excalidraw Diagram**: [Link to diagram](https://excalidraw.com/)

## 1. Functional & Non-Functional Requirements

- Functional: ...
- Non-Functional: Latency (`p99 < X ms`), Availability (`99.99%`), Consistency model.

## 2. Capacity & Back-of-the-Envelope Math

- QPS (read/write), storage growth per year, network bandwidth.

## 3. High-Level Architecture & Data Model

- Core components, APIs, storage schema, partitioning key.

## 4. Deep Dives & Bottlenecks

- Failure modes, hot partitions, caching strategy, trade-offs.
```
