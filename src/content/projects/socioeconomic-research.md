---
title: Temporal Analysis of the Impact of Global Socio-Economic News on the Indian Economy
cover:
  file: socioeconomic-research.webp
  alt: Conceptual illustration of communities, infrastructure and economic growth.
status: Ongoing independent research project
order: 1
summary: A longitudinal analysis of whether shifts in global socioeconomic news sentiment precede changes in Indian GDP, CPI and inflation indicators.
problem: How does sentiment in global socioeconomic news relate to changes in Indian economic indicators over time?
methodology: Topic-based news collection, semantic filtering, sentiment scoring and quarterly time-series analysis.
interpretation: Granger causality tests whether past sentiment values add predictive information about an economic indicator after accounting for the indicator’s own history in the model. It evaluates predictive temporal relationships. Establishing structural causation would require a separate identification strategy.
limitations:
  - Search coverage and selection can favour some publishers, events and perspectives within English-language reporting.
  - Lexicon-based TextBlob scores can miss domain-specific meaning, sarcasm and context.
  - Quarterly aggregation can hide short-lived sentiment shifts and obscure timing within a quarter.
  - The quarterly sample constrains lag choices and the precision of time-series estimates.
  - Testing many topics, lags and indicators increases the chance of false positives. Multiple-testing considerations are part of the analysis.
---

## Problem statement

This independent research project began around April 2024.

Economic indicators and news sentiment move at different frequencies. This study examines whether forming consistent quarterly topic series helps reveal how changes in global news sentiment relate to changes in Indian economic indicators over time.

## Dataset and scope

The news corpus covers global English-language reporting across socioeconomic topics. The observational count is **topic records**. A news article can be relevant to more than one topic, so the topic-record count does not measure unique articles. The economic series cover Indian GDP, CPI and inflation.

## Methodology

The analysis aligns the observation window and quarterly definitions of the sentiment and economic series. Correlation analysis examines co-movement, stationarity tests inform the time-series specification, and Granger tests examine predictive ordering across lags.

## Technical implementation

GNews supplies the topic searches, and MongoDB supports topic-oriented storage and deduplication. After article extraction and NLP preprocessing, SentenceTransformer embeddings and cosine similarity provide a semantic relevance filter. TextBlob supplies article-level sentiment scores, which are aggregated quarterly before alignment with the economic indicators.
