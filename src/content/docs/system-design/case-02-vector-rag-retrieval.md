---
title: "Case Study 2 — Low-Latency Vector Search & Retrieval Engine"
description: Deep dive su architettura di ricerca ibrida (BM25 + HNSW), sharding, latenza p99 e osservabilità.
---

Un caso studio direttamente collegato al **Macro-Progetto #1**, utile per capire come progettare motori di retrieval vettoriale con vincoli stretti di latenza (`p99`).

## 1. Requisiti & Contesto

- **Scenario**: un servizio di ricerca semantica e RAG deve indicizzare milioni di documenti aggiornati continuamente e rispondere a query ibride (testo + filtri su metadati + similarità vettoriale).
- **Requisiti Non-Funzionali**:
  - Latenza query: `p99 < 30 ms` su `10M` vettori (`768` dimensioni).
  - Alta disponibilità in lettura (`99.9%`) e freschezza dell'indice (`< 10s` dall'ingestion).
  - Qualità di retrieval misurabile (`recall@10 >= 0.95` rispetto a brute-force esatto).

## 2. Stime di Memoria (Perché la RAM conta)

- `10M` vettori × `768` float32 (`4 byte`) ≈ **`30.7 GB`** solo per i vettori grezzi.
- Con grafo **HNSW** (`M=16`, overhead ~1.3–1.5×) → **`~45 GB` di RAM** per tenere l'indice in memoria.
- **Implicazione architetturale**: non sta comodamente in una singola istanza piccola → servono **sharding** e/o **quantizzazione** (Scalar Quantization `int8` riduce la RAM di ~4× con minima perdita di recall).

## 3. Architettura & Flusso Dati

```text
Document Updates ──▶ Kafka/Redpanda ──▶ Embedding Workers (batching + ONNX/GPU)
                                               │
                                               ▼
                                    Vector Index Shards (HNSW + Metadata)
                                               ▲
Client Query ──▶ Query Router (gRPC/FastAPI) ──┴──▶ Scatter-Gather + Reciprocal Rank Fusion (BM25 + ANN)
                      │
                      ▼
               Redis Cache (query frequenti) + Prometheus / OpenTelemetry
```

## 4. Deep Dive & Trade-Off Chiave

1. **HNSW vs IVF-Flat**: **HNSW** offre latenza `p99` eccellente e alto `recall@k`, ma consuma più RAM e ha build time più lento; **IVF** usa meno memoria ed è più rapido da ricostruire, ma richiede tuning di `nlist`/`nprobe` per evitare crolli di recall.
2. **Pre-filtering vs Post-filtering sui metadati**: filtrare *dopo* la ricerca ANN rischia di restituire meno di `K` risultati se il filtro è selettivo; filtrare *durante* la traversata del grafo HNSW (con bitset/indici invertiti) mantiene `K` risultati validi controllando la latenza.
3. **Tail Latency (`p99`)**: usare **gRPC** o connessioni HTTP keep-alive, batching dinamico lato embedding worker, timeout per-shard e hedged requests / fallback su cache per evitare che uno shard lento degradi l'intera query.
