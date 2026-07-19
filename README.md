# LocalScout

> **AI-powered local business discovery** inspired by Yelp and Google Maps, combining **hybrid search** with **retrieval-augmented generation (RAG)** to understand natural-language queries and explain every result.

LocalScout combines **hybrid search** — semantic vector search, PostgreSQL full-text search, and PostGIS geospatial filtering — with **retrieval-augmented generation (RAG)** for grounded AI explanations and summaries, so users can search naturally:

> _"quiet café with wifi for remote work"_

Instead of matching only keywords, LocalScout understands **meaning**, **location**, and **business metadata**, then explains **why** each business was recommended.

---

## Features

- Natural-language business search
- Hybrid search (semantic vector search + full-text search + geospatial filtering)
- Retrieval-Augmented Generation (RAG) for grounded AI-generated summaries and search explanations
- Reviews and ratings
- Business ownership & claim workflow
- Admin moderation and analytics
- Queue-driven AI pipelines using BullMQ

---

# Architecture

LocalScout is built as a modular full-stack application.

```
Next.js
     │
     ▼
 NestJS API
     │
 ├── PostgreSQL + PostGIS
 ├── pgvector
 ├── Redis
 └── OpenAI
```

---

# Hybrid Search + RAG

LocalScout uses a hybrid retrieval pipeline instead of relying solely on an LLM.

1. The user's natural-language query is converted into an embedding.
2. Semantic similarity search retrieves relevant businesses using pgvector.
3. PostgreSQL full-text search improves keyword precision.
4. PostGIS filters businesses by geographic constraints.
5. The retrieved businesses and reviews become context for an LLM using Retrieval-Augmented Generation (RAG).
6. The LLM generates grounded search explanations and business summaries based on that retrieved context — falling back to structured, metadata-based explanations when LLM generation is skipped or unavailable.

```
User Query
     │
     ▼
  Next.js
     │
     ▼
NestJS Search Service
     │
     ├── PostgreSQL Full-Text Search
     ├── pgvector (semantic similarity)
     └── PostGIS (geospatial filtering)
     │
     ▼
Retrieved Businesses & Reviews (context)
     │
     ▼
OpenAI — RAG (explanations & summaries)
     │
     ▼
API Response
```

This approach combines the precision of structured search with the flexibility of large language models while reducing hallucinations.

---

# Tech Stack

| Layer          | Technology                                                                                      |
| -------------- | ----------------------------------------------------------------------------------------------- |
| Frontend       | Next.js (App Router), TypeScript, Tailwind CSS v4, shadcn/ui, React Query, React Hook Form, Zod |
| Backend        | NestJS, TypeScript, Drizzle ORM, Swagger                                                        |
| Database       | PostgreSQL, PostGIS, pgvector                                                                   |
| Cache / Queue  | Redis, BullMQ                                                                                   |
| AI             | OpenAI (Embeddings, RAG-Powered Search Explanations, Summaries), Langfuse                       |
| Observability  | OpenTelemetry, Langfuse                                                                         |
| Infrastructure | Docker Compose                                                                                  |

---

# Repository Structure

```
apps/
├── web/                 # Next.js frontend
└── api/
    └── src/
        ├── auth/
        ├── users/
        ├── business/
        ├── reviews/
        ├── search/
        ├── ai/
        ├── queue/
        ├── admin/
        ├── analytics/
        └── common/

packages/
└── types/               # Shared TypeScript types

AGENTS.md                # Entry point for AI agents / implementation work
context/                 # Project documentation
```

---

# Documentation

This repository uses a documentation-first workflow for both developers and AI agents.

## Documentation Responsibilities

| Document                        | Purpose                                         |
| -------------------------------- | ----------------------------------------------- |
| `AGENTS.md` (root)               | Entry point for implementation work             |
| `context/project-overview.md`    | Product vision, goals, scope                    |
| `context/architecture.md`        | System architecture and technical design        |
| `context/build-plan.md`          | Planned implementation phases                   |
| `context/progress-tracker.md`    | Current implementation status                   |
| `context/code-standards.md`      | Coding conventions and architectural rules      |
| `context/library-docs.md`        | Project-specific usage of third-party libraries |
| `context/ui-tokens.md`           | Design tokens                                   |
| `context/ui-rules.md`            | Design principles and UI rules                  |
| `context/ui-registry.md`         | Reusable UI patterns and components             |

---

# Getting Started

## Prerequisites

- Node.js 22+
- Docker
- PostgreSQL
- Redis

---

## Installation

```bash
npm install
```

---

## Start Infrastructure

```bash
docker compose up -d
```

---

## Environment Variables

Copy the example environment files:

```text
apps/web/.env.example
apps/api/.env.example
```

Create:

```text
apps/web/.env
apps/api/.env
```

Fill in the required values before starting the application.

---

## Database

Run migrations:
Run

```bash
npm run db:migrate
```

---

## Development

Start the development servers:

```bash
npm run dev
```

---

# Core Architectural Rules

These invariants are enforced throughout the project:

- Controllers never contain business logic.
- Services never build SQL.
- Repositories are the only layer that accesses the database.
- Only the AI module communicates with OpenAI.
- Long-running AI work always runs through BullMQ.
- The frontend communicates only with the NestJS API.
- Client-side validation never replaces server-side validation or authorization.
- Configuration is accessed through NestJS `ConfigModule`, never `process.env` directly inside business logic.

The complete list lives in:

- `context/architecture.md`
- `context/code-standards.md`

---

# Project Status

🚧 **In active development**

Development follows the phased implementation plan documented in:

```
context/build-plan.md
```

Current implementation progress is tracked in:

```
context/progress-tracker.md
```

---

---

# License

**TBD**
