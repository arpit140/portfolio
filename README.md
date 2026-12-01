# Arpit Singh — AI/ML & Data Engineer Portfolio

English-only static portfolio website tailored to Arpit Singh's resume and engineering experience in self-hosted LLM infrastructure, AI agents/RAG, high-throughput streaming ETL pipelines, and backend cloud systems.

## Running Locally

```bash
npm start
# or
python3 server.py
```

By default `server.py` serves on `http://127.0.0.1:8080/` (override via `PORT` env var or CLI argument).

## Routes

- `/` — Home overview, featured systems, profile snapshot, capabilities, contact
- `/profile/` — Engineering background, methodology, timeline & education
- `/skills/` — Capabilities hub + interactive stack breakdown
  - `/skills/llm-systems/`
  - `/skills/ai-agents-rag/`
  - `/skills/data-pipelines/`
  - `/skills/backend-cloud/`
- `/portfolio/` — Production systems hub with category filters & water-sink case transitions
  - `/portfolio/b2w-llm-platform/`
  - `/portfolio/resume-jd-lead-ai/`
  - `/portfolio/clarity-cdp/`
  - `/portfolio/event-etl-pipelines/`
  - `/portfolio/ai-email-support/`
  - `/portfolio/uat-cloud-infra/`
- `/contact/` — Direct contact details (`arpitsingh140220@gmail.com`, `+91 7488552785`, LinkedIn) and inquiry form
- `/privacy/` & `/terms-conditions/` — Legal & privacy notices
