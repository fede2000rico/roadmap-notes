---
title: "Case Study 1 — Pipeline Telemetria Industriale ad Alto Throughput"
description: Deep dive architetturale su ingestion streaming di sensori industriali, backpressure, out-of-order events e alerting.
---

Un caso studio vicino al contesto **Data Engineering industriale**, analizzato con la lente di **System Design (Google L4)** per ragionare su throughput, affidabilità e costi.

## 1. Requisiti & Contesto

- **Scenario**: migliaia di macchinari/sensori inviano telemetria (temperatura, vibrazioni, pressione, stato ciclo) ogni secondo verso una piattaforma centrale per monitoring real-time, rilevamento anomalie e analytics storico.
- **Requisiti Funzionali**:
  - Ingestion continua di eventi JSON/Protobuf da gateway edge.
  - Rilevamento anomalie quasi real-time (finestre temporali di 1–5 minuti).
  - Storage storico interrogabile per analisi retrospettive e training ML.
- **Requisiti Non-Funzionali**:
  - Latenza end-to-end per alert critici: `< 5 secondi` (`p99`).
  - Zero perdita silenziosa di dati in caso di picchi o disconnessioni temporanee dell'edge.

## 2. Stime di Capacità (Order of Magnitude)

- `10.000` sensori × `1` evento/sec = `10.000` eventi/sec (`~100k` eventi/sec nei picchi di burst).
- Dimensione media evento: `300 byte` → `~3 MB/s` medi (`~260 GB/giorno` raw, riducibili del 70–80% in Parquet/columnar).

## 3. Architettura & Flusso Dati

```text
Edge Gateways ──(MQTT/gRPC)──▶ Ingestion API ──▶ Kafka/Redpanda (partizionato per device_id)
                                                       │
                    ┌──────────────────────────────────┴──────────────────────────────────┐
                    ▼                                                                     ▼
        Stream Processor (Flink / Spark / Python)                             Cold Path (Object Storage)
        - Deduplica & watermark (out-of-order)                                - Parquet partizionato per data/impianto
        - Aggregazioni su sliding window                                      - Query analitiche & training ML
                    │
                    ▼
        Time-Series DB (TimescaleDB / ClickHouse) + Alerting
```

## 4. Deep Dive & Trade-Off Chiave

1. **Partitioning Key**: partizionare Kafka per `device_id` garantisce l'ordinamento per singolo sensore, ma espone al rischio di **hot partition** se un impianto genera molto più traffico degli altri (mitigazione: sub-key o salting per metriche non strettamente ordinate).
2. **Out-of-Order & Late Events**: in ambienti industriali la rete edge può andare offline e inviare backlog ore dopo. Servono **event-time** (non processing-time) e **watermark** con finestra di tolleranza + Dead Letter Queue / backfill batch.
3. **Backpressure & Delivery Guarantees**: preferire **at-least-once** + consumatori **idempotenti** (chiave `(device_id, event_ts)` in upsert) invece di *exactly-once* distribuito costoso.
