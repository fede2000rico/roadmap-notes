---
title: "Macro-Progetti Portfolio"
description: Due progetti end-to-end ad alto impatto per dimostrare competenze su sistemi distribuiti, latenza, Kubernetes e MLOps.
---

Due macro-progetti da sviluppare progressivamente una volta consolidate le basi, senza scadenze rigide ma con standard da produzione.

---

## Progetto #1 — Low-Latency Vector & Embedding Retrieval Engine

Un sistema focalizzato su **indicizzazione, retrieval e latenza** (`p50`/`p95`/`p99`), molto rilevante per infrastrutture Search, Data e LLM Context Quality.

### Architettura & Componenti

- **Ingestion in streaming**: Redpanda / Kafka + worker (Python, Go o C++) che legge documenti/eventi, genera embeddings e li indicizza.
- **Query & Retrieval Engine**: Qdrant / `pgvector` oppure indice ANN (es. HNSW) esposto tramite **FastAPI** o **gRPC**.
- **Benchmarking & Load Testing**: simulazione di traffico concorrente con **`k6`** per misurare latenza `p50` / `p95` / `p99`, throughput (QPS) e saturazione CPU/memoria.
- **Osservabilità completa**: metriche **Prometheus**, dashboard **Grafana** e distributed tracing con **OpenTelemetry**.

### Deliverable per il Portfolio

- Un README tecnico stile **RFC / Design Doc** con architettura, trade-off scelti, grafici di latenza prima/dopo le ottimizzazioni e colli di bottiglia risolti.

---

## Progetto #2 — Cloud-Native MLOps / Serving Platform

Un progetto orientato a dimostrare di saper gestire un servizio ML in produzione come un **Systems Engineer** (costi, retry, backpressure, monitoring e failover).

### Architettura & Componenti

- **Model Serving**: modello leggero (classificazione o piccolo server LLM/embedding) con **vLLM**, **ONNX Runtime** o **FastAPI**.
- **Infrastruttura dichiarativa (IaC)**: provisioning con **Terraform** (VPC, IAM, Object Storage, cluster).
- **Orchestrazione Kubernetes**: cluster locale (`kind` / `k3s`) o cloud (GCP/AWS) con `Deployment`, `Service`, `Ingress`, **Helm chart**, autoscaling (**HPA**) e rollout sicuri (**Canary / Rolling Update**).
- **CI/CD & Testing automatico**: pipeline GitHub Actions con `pytest`, linting, build container multi-stage e check di regressione sulla latenza del modello.

### Deliverable per il Portfolio

- Repository riproducibile con spin-up automatizzato, dashboard di latenza/error-rate e documentazione delle scelte operative (autoscaling, budget, failover).
