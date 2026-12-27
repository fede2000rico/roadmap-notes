---
title: "DSA Base, Concorrenza & DDIA"
description: Fondamenta algoritmiche (livello Google L4), concorrenza, performance e sistemi distribuiti senza scadenze rigide.
---

## Obiettivo

Nei colloqui di livello **Software Engineer III (L4)**, il codice non deve solo "funzionare": deve essere **production-quality** (Python, Go o C++), pulito, testabile e discusso ad alta voce prima di scrivere una riga.

## 1. DSA Base (Integrazione Graduale)

Focus su esercizi **Easy/Medium** per costruire memoria muscolare sui pattern ricorrenti (obiettivo indicativo: ~60 problemi ben compresi, senza fretta):

- **Array & Hash Maps**: frequency map, prefix sum, lookup in `O(1)`
- **Two Pointers & Sliding Window**: finestre fisse e dinamiche
- **Binary Search**: ricerca su spazio monotono e gestione dei boundary
- **Stack & Queue**: validazione, monotonic stack, BFS
- **Trees & Graphs**: DFS (ricorsiva/iterativa), BFS, rilevamento cicli, componenti connesse
- **Heaps**: Top-K, merge di stream ordinati

### Abilità pratica

- Abituarsi a scrivere codice su **editor semplice (senza autocomplete)**.
- Dichiarare sempre **complessità temporale e spaziale** e verificare **casi limite** (input vuoto, duplicati, valori negativi, overflow).

## 2. Concorrenza & Performance

Argomenti essenziali per passare da pipeline applicative a ruoli infrastrutturali:

- **Memoria & CPU**: Stack vs Heap, CPU cache locality, costo delle allocazioni
- **Modelli di esecuzione**: Thread vs Process, GIL in Python, `asyncio` e I/O non bloccante
- **Profiling base**: misurare CPU, memoria e I/O per individuare i veri colli di bottiglia

## 3. Libro Guida — *Designing Data-Intensive Applications* (DDIA)

Lettura mirata dei capitoli chiave di Martin Kleppmann da riassumere in `ddia/`:

- **Replication**: single-leader, multi-leader, leaderless e replication lag
- **Partitioning**: range vs hash partitioning, hot keys e rebalancing
- **Transactions**: garanzie ACID e livelli di isolamento
- **Stream Processing**: log di eventi, delivery semantics e windowing
