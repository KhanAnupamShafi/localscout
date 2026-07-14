# LocalScout

> **AI-powered local business discovery** inspired by Yelp and Google Maps, built around **natural-language search** instead of traditional keyword matching.

LocalScout combines **semantic vector search**, **PostgreSQL full-text search**, and **PostGIS geospatial filtering** so users can search naturally:

> _"quiet café with wifi for remote work"_

Instead of matching only keywords, LocalScout understands **meaning**, **location**, and **business metadata**, then explains **why** each business was recommended.

---

## Features

- Natural-language business search
- Semantic vector search with AI embeddings
- Geospatial filtering with PostGIS
- Reviews and ratings
- Business ownership & claim workflow
- AI-generated business summaries and search explanations
- Hybrid search (semantic + full-text + location)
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

# Tech Stack

| Layer          | Technology                                                                                      |
| -------------- | ----------------------------------------------------------------------------------------------- |
| Frontend       | Next.js (App Router), TypeScript, Tailwind CSS v4, shadcn/ui, React Query, React Hook Form, Zod |
| Backend        | NestJS, TypeScript, Drizzle ORM, Swagger                                                        |
| Database       | PostgreSQL, PostGIS, pgvector                                                                   |
| Cache / Queue  | Redis, BullMQ                                                                                   |
| AI             | OpenAI (Embeddings, Summaries, Search Explanations), Langfuse                                   |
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
