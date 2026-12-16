export const placeBenchmark = {
  destinations: 1609,
  states: 28,
  territories: 8,
  publicQueries: 20,
  historicalQueries: 12,
  rows: [
    { label: "Legacy baseline", public: 0.221, historical: 0.267 },
    { label: "Word TF-IDF", public: 0.25, historical: 0.437 },
    { label: "Character TF-IDF", public: 0.325, historical: 0.608 },
    { label: "Lexical retrieval", public: 0.3, historical: 0.655 },
    { label: "Semantic retrieval", public: 0.481, historical: 0.719 },
    { label: "Hybrid retrieval", public: 0.492, historical: 0.714 },
  ],
};

export const languageBenchmark = {
  testWindows: 19724,
  heldOutStories: 2,
  unknownTargetRate: 8.46,
  baseline: {
    label: "Smoothed bigram",
    perplexity: 307.15,
    top1: 15,
    top5: 34.47,
  },
  lstm: { label: "LSTM", perplexity: 138.95, top1: 15.9, top5: 34.17 },
};

const { baseline, lstm } = languageBenchmark;
export const languageImpact = {
  perplexityReduction: (
    ((baseline.perplexity - lstm.perplexity) / baseline.perplexity) *
    100
  ).toFixed(2),
  top1Gain: (lstm.top1 - baseline.top1).toFixed(2),
  top5Decline: (baseline.top5 - lstm.top5).toFixed(2),
};
