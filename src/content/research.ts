export const research = {
  period: "Q1 2014 to Q2 2025",
  metrics: [
    { value: 161166, label: "Topic records" },
    { value: 25, label: "Socioeconomic topics" },
    { value: 46, label: "Quarterly periods" },
    { value: 11.5, label: "Years of coverage" },
  ],
  stages: [
    {
      label: "Collect and prepare",
      steps: [
        "Collect global English-language news through GNews.",
        "Store topic records in MongoDB and deduplicate.",
        "Extract article text and preprocess it for NLP.",
      ],
    },
    {
      label: "Score and align",
      steps: [
        "Filter for relevance with SentenceTransformer embeddings and cosine similarity.",
        "Score sentiment with TextBlob and aggregate it by quarter.",
        "Align sentiment with Indian GDP, CPI and inflation indicators.",
      ],
    },
    {
      label: "Test temporal relationships",
      steps: [
        "Examine correlations and test for stationarity.",
        "Test predictive temporal relationships with Granger causality.",
        "Account for multiple hypothesis testing when interpreting results.",
      ],
    },
  ],
};
