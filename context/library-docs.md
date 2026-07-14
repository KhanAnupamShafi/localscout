# Library Docs

Project-specific usage patterns for third-party libraries used in **LocalScout**.

This document is **not** a replacement for official documentation.

Its purpose is to document **how this project uses each library**, including shared conventions, wrapper functions, limitations, and architectural decisions that differ from the library's defaults.

Only document patterns that already exist in the codebase.

If a library has not yet been integrated, leave its section empty rather than documenting hypothetical usage.

---

# Before Using Any Library

Before implementing a feature that depends on a third-party library:

1. Read `AGENTS.md`.
2. Check whether an MCP server or project skill exists.
3. Read this document for LocalScout-specific conventions.
4. Consult the library's official documentation if required.

Priority:

```
Official Documentation / MCP
        ↓
AGENTS.md
        ↓
Library Docs (project patterns)
        ↓
General knowledge
```

Never invent APIs or rely on outdated examples.

---

# Documentation Rules

Only document:

- Wrapper functions
- Shared configuration
- Project conventions
- Architectural restrictions
- Common pitfalls
- Integration patterns

Do **not** document:

- Installation steps
- Beginner tutorials
- Complete API references
- Features the project does not use

---

# Drizzle ORM

**Purpose**

Database access layer.

Used only inside repositories.

## Project Pattern

_To be documented after implementation._

Example topics:

- Repository structure
- Transaction pattern
- Raw SQL usage
- Migration workflow
- Combined pgvector + PostGIS queries

## Rules

- Drizzle exists only inside repositories.
- Services never write SQL.
- Repositories never contain business logic.

---

# PostgreSQL

**Purpose**

Primary database.

## Project Pattern

_To be documented after implementation._

Example topics:

- Extensions
- Index strategy
- Full-text search
- PostGIS usage
- pgvector usage

---

# NestJS

**Purpose**

Backend application framework.

## Project Pattern

_To be documented after implementation._

Example topics:

- Module layout
- Dependency injection
- ConfigModule
- Exception filters
- Guards
- Interceptors

---

# Next.js

**Purpose**

Frontend framework.

## Project Pattern

_To be documented after implementation._

Example topics:

- Server Components
- Client Components
- Route groups
- Data fetching
- Server Actions
- API consumption

---

# BullMQ

**Purpose**

Background processing.

## Project Pattern

_To be documented after implementation._

Example topics:

- Queue names
- Job payloads
- Retry strategy
- Worker structure
- Idempotency

---

# Redis

**Purpose**

Caching and BullMQ backend.

## Project Pattern

_To be documented after implementation._

Example topics:

- Cache keys
- TTL strategy
- Invalidation
- Separation from BullMQ keys

---

# OpenAI

**Purpose**

Embeddings and LLM generation.

## Project Pattern

_To be documented after implementation._

Example topics:

- AI service wrapper
- Embedding generation
- Review summaries
- Search explanations
- Model selection
- Prompt versioning

## Rules

- Only the AI module calls OpenAI.
- Never instantiate an OpenAI client outside the AI module.

---

# Langfuse

**Purpose**

LLM observability.

## Project Pattern

_To be documented after implementation._

Example topics:

- Trace wrapper
- Prompt versioning
- Metadata
- User feedback
- Cost tracking

---

# OpenTelemetry

**Purpose**

Application observability.

## Project Pattern

_To be documented after implementation._

Example topics:

- API spans
- Database spans
- Redis spans
- BullMQ spans
- Custom spans

---

# React Query

**Purpose**

Server state management.

## Project Pattern

_To be documented after implementation._

Example topics:

- Query keys
- Mutation patterns
- Cache invalidation
- Infinite queries

---

# React Hook Form

**Purpose**

Form state management.

## Project Pattern

_To be documented after implementation._

Example topics:

- Form provider
- Shared components
- Validation
- Error handling

---

# Zod

**Purpose**

Frontend validation.

## Project Pattern

_To be documented after implementation._

Example topics:

- Shared schemas
- Form validation
- API validation

---

# class-validator

**Purpose**

Backend DTO validation.

## Project Pattern

_To be documented after implementation._

Example topics:

- DTO organization
- Shared validators
- Nested validation

---

# Tailwind CSS

**Purpose**

Styling.

## Project Pattern

_To be documented after implementation._

Example topics:

- Layout patterns
- Responsive conventions
- CSS variables
- Component spacing

---

# shadcn/ui

**Purpose**

UI component library.

## Project Pattern

_To be documented after implementation._

Example topics:

- Component customization
- Theme overrides
- Shared wrappers

---

# Adding a New Library

When introducing a new third-party dependency:

1. Add a new section to this document.
2. Document only patterns that exist in the codebase.
3. Avoid copying examples from external documentation.
4. Record any project-specific wrappers or conventions.
5. If the new library changes system architecture, update `architecture.md`.
6. If it changes coding conventions, update `code-standards.md`.

This document should always reflect the current implementation—not future plans.
