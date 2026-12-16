---
title: RNN Next-Word Prediction V2
cover:
  file: rnn-prediction.webp
  alt: Conceptual illustration of tokens flowing through a recurrent network.
diagram:
  file: lstm-architecture.svg
  alt: Integer token IDs pass through 64-dimensional embeddings and a 64-unit LSTM into a vocabulary-sized dense output.
status: V2 held-out evaluation
order: 3
summary: A language-modelling experiment that compares a smoothed bigram baseline with an embedding-based LSTM on stories held out from training.
problem: A next-word prediction model comparing a recurrent neural network with a statistical bigram baseline on previously unseen stories.
methodology: Story-level dataset splitting, a training-only vocabulary, word embeddings, an LSTM model and held-out evaluation.
benchmark: language
repository: https://github.com/vin9381-triv/Text-Prediction-Using-RNN
interpretation: Perplexity reflects the probability assigned to the true target across all windows. Top-k accuracy records whether the target appears among the highest-ranked predictions. A model can assign more probability to the correct word without moving it into the top five. Here, perplexity and top-1 accuracy improved while top-5 accuracy declined.
limitations:
  - A single-author literary corpus limits generalization to modern or unrelated text.
  - Out-of-vocabulary targets constrain evaluation and prediction.
  - Short interactive prompts can differ from the context windows used in training.
---

## Problem statement

The original project was completed in late 2025 and modernised in December 2026.

The experiment asks whether a neural model improves next-word prediction over a smoothed bigram on stories it did not see during training. The baseline provides a direct comparison on the same held-out windows.

## Dataset and scope

The corpus is Arthur Conan Doyle’s _The Adventures of Sherlock Holmes_, available as [Project Gutenberg ebook 1661](https://www.gutenberg.org/ebooks/1661). Complete stories are assigned to training, validation or test splits, keeping overlapping windows from the same story within a single split.

## Methodology

Build the vocabulary from the training split, represent tokens as integers, and evaluate on independent held-out stories. Use the validation split for early stopping and report perplexity, top-1 accuracy and top-5 accuracy on the test windows.

## Technical implementation

The neural model learns token embeddings and uses an LSTM to model the input sequence. Training uses sparse categorical cross-entropy. The smoothed bigram estimates next-word probabilities from observed token pairs while assigning probability to unseen pairs.
