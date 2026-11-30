---
title: "CampusIQ"
year: 2025
domain: "llm"
order: 1
featured: true
summary: "RAG assistant for Dayananda Sagar University: crawls every department’s pages and answers questions with token-aware LLM routing."
role: "Team project · published at IEEE RCSM 2025"
pipeline: ["Scrapy ×15", "MongoDB", "MiniLM retrieval", "Token router", "Llama 3"]
stack: ["FastAPI", "LangChain", "Llama 3", "Sentence-Transformers", "BART", "Scrapy", "MongoDB", "React"]
paper: "https://ieeexplore.ieee.org/abstract/document/11507246"
paperLabel: "IEEE paper"
metrics:
  - { value: "140+", label: "student users" }
  - { value: "15+", label: "faculty users" }
  - { value: "IEEE", label: "RCSM 2025" }
---
## The problem

University information is scattered across dozens of department pages that are hard to search. Students end up asking the same questions over and over. CampusIQ lets them ask in plain language instead.

## How it works

1. **Crawl.** Scrapy spiders, three per department (CSE, CST, AI & ML, Data Science, Cyber Security), crawl the university site and store the cleaned text in per-department MongoDB collections.
2. **Retrieve.** Each question is routed to its department and matched against the stored passages using `all-MiniLM-L6-v2` sentence embeddings.
3. **Answer.** The retrieved context goes to a language model that writes the answer.

## Two phases

**Phase 1** was a Flask API with BART (`facebook/bart-large`) generating answers from the retrieved passages.

**Phase 2** rebuilt the backend on FastAPI and LangChain, with Llama 3 served through Fireworks AI. It added user sign-up and login, a feedback endpoint, and a way for staff to add new department data.

## Adoption

CampusIQ was used by **15+ faculty members and 140+ students** from my batch, and is still in limited use with the current batch.

## Measuring it

We built an evaluation harness that replays logged questions and scores the answers against references with **ROUGE-1, ROUGE-L and BLEU**, broken down per department, so model changes could be compared instead of eyeballed.

## Published

The architecture, especially the **token-aware routing** that sends short contexts to lightweight LLMs like Llama 3 and long ones to heavier models, became an IEEE paper: *LangChain Orchestrated Ecosystem for Token-Aware LLM Routing, Hybrid Semantic Retrieval and Explainable Conversational Automation with Dynamic Data Handling* (IEEE RCSM 2025).
