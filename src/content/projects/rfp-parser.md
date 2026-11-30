---
title: "RFP Document Parser"
year: 2024
domain: "llm"
order: 2
featured: true
summary: "LLM-powered extraction of bid numbers, titles, due dates and contacts from PDF / HTML RFPs into clean JSON."
pipeline: ["PDF / HTML", "Text extraction", "GPT structured prompt", "JSON"]
stack: ["OpenAI API", "Streamlit", "PyPDF2", "BeautifulSoup", "Python"]
repo: "https://github.com/keshh22/RFPExtractor"
metrics:
  - { value: "2", label: "input formats" }
  - { value: "JSON", label: "structured output" }
---
## The problem

RFPs are long, inconsistently formatted documents, and the few fields that matter (bid number, title, due date, contacts) are buried somewhere inside. Copying them out by hand is slow and error-prone.

## How it works

1. Upload a **PDF or HTML** RFP. Text is extracted with PyPDF2 or BeautifulSoup, and you can inspect the raw text the model sees.
2. The text is sent to a GPT model with a structured extraction prompt.
3. The fields come back as **clean JSON**, shown in the app and available to download.

Bring your own OpenAI API key in the sidebar, and the whole thing runs locally with `streamlit run app.py`.
