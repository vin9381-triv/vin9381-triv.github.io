---
title: Place Recommender V2
cover:
  file: place-recommender.webp
  alt: Conceptual illustration of travel routes and landmarks in India.
diagram:
  file: place-retrieval.svg
  alt: A search query feeds TF-IDF lexical and MiniLM semantic rankers. Weighted reciprocal rank fusion combines both ranked lists.
status: V2 benchmark evaluation
order: 2
summary: A reproducible Indian destination search system that compares lexical, semantic and hybrid ranking on two offline benchmarks.
problem: An information retrieval system that recommends Indian travel destinations using lexical, semantic and hybrid search.
methodology: TF-IDF retrieval, MiniLM sentence embeddings, Reciprocal Rank Fusion and geographic filtering across a catalogue of 1,609 Indian destinations.
benchmark: place
repository: https://github.com/vin9381-triv/Place-Recommender
interpretation: Hybrid retrieval placed first on the public benchmark, while semantic retrieval placed first on the historical benchmark. Confidence intervals for the hybrid-versus-semantic differences include zero, so these evaluations do not establish hybrid retrieval as statistically superior to semantic retrieval.
limitations:
  - Both evaluation sets are small, so differences are sensitive to the query mix.
  - Relevance judgments were partially AI-assisted.
  - Offline ranking scores measure performance against the benchmark judgments. User satisfaction requires separate evaluation.
---

## Problem statement

Destination searches can use place names, descriptive words or concepts expressed in different terms from those in a catalogue. The project compares how retrieval approaches handle those queries using the same destination collection.

## Dataset and scope

The catalogue is derived from Wikidata and covers Indian destinations across states and union territories. The public and historical benchmarks are reported separately because they contain different query sets.

## Methodology

The comparison includes a legacy baseline, word- and character-level TF-IDF, lexical retrieval, semantic retrieval, and hybrid retrieval. Word and character features provide term- and string-level signals. SentenceTransformer MiniLM embeddings provide semantic similarity. The hybrid ranker combines the lexical and semantic rankings with Reciprocal Rank Fusion, which uses positions in the component rankings.

## Technical implementation

The Python system exposes retrieval through a Flask API and a demonstration interface. Docker provides a portable runtime. Dependencies are managed with uv, and automated tests and continuous integration support reproducible changes.
