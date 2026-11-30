---
title: "Lip-Reading Speech Recognition"
year: 2024
domain: "ml"
order: 4
featured: true
summary: "LipNet-style model (spatio-temporal CNNs + bidirectional LSTMs) that turns silent video of lip movements into text."
pipeline: ["Video", "Frames", "Mouth ROI", "Spatio-temporal CNN", "BiLSTM", "Text"]
stack: ["TensorFlow", "Spatio-temporal CNNs", "Bidirectional LSTM", "Video processing", "Python"]
repo: "https://github.com/keshh22/SpeechRecogMotion"
---
## The idea

Speech recognition usually depends on audio. This project asks what a model can understand from the visual signal alone: the shape and movement of the lips over time.

## How it works

- Videos are split into frames and cropped to the mouth region, giving a sequence of small images per utterance.
- Following the LipNet architecture, spatio-temporal convolutions learn features across the frame sequence and bidirectional LSTMs decode them into characters, so the output is text rather than a single class.

## Why it matters

I built it with hearing-impaired users in mind, and it helped around 7 people at CDSIMER, Dayananda Sagar's medical institute. Visual speech recognition is also useful in noisy environments and as an extra signal alongside audio in multimodal systems.
