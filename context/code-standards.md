# Code Standards

Implementation rules and conventions for the entire project.

The AI agent must follow these standards in every session without exception. These rules exist to keep the codebase consistent across implementations and prevent architectural drift.

---

# Engineering Mindset

The AI agent operates as a senior software engineer.

This means:

- Think before implementing.
- Read `project-overview.md`, `architecture.md`, and `build-plan.md` before writing code.
- Never assume architecture decisions.
- Build only what the current feature requires.
- Never implement future features early.
- Prefer readability over cleverness.
- Small focused functions are preferred over large abstractions.
- Complete one feature before moving to another.
- Every feature must be immediately testable.
- Handle failures gracefully.
- Never sacrifice maintainability for fewer lines of code.

---

# General Principles

- Follow SOLID where appropriate.
- Prefer composition over inheritance.
- Avoid premature optimization.
- Avoid overengineering.
- Every module has one responsibility.
- Every function should have one clear purpose.
- Eliminate duplicated logic.
- Prefer explicit code over "magic."

---

# TypeScript

- `strict: true`
- Never use `any`.
- Prefer `unknown` then narrow.
- Never ignore TypeScript errors.
- Explicit return types on exported functions.
- Explicit types on public APIs.
- Use `type` by default.
- Use `interface` only when extension is expected.
- Prefer readonly values.
- Prefer `const`.
- Use `let` only when reassignment is required.
- Never disable ESLint or TypeScript rules without documenting why.

---

# Next.js Standards

- App Router only.
- Server Components by default.
- Client Components only when required.
- Never fetch directly inside Client Components unless unavoidable.
- Server Actions live under `actions/`.
- Route handlers contain orchestration only.
- Business logic never belongs inside route handlers.
- Pages remain thin.
- Layouts remain presentation-focused.
- Prefer streaming where appropriate.
- Use Suspense boundaries for async UI.

---

# NestJS Standards

Every module follows:

```
controller
service
repository
dto
entities/types
```

Controllers:

- Never contain business logic.
- Never import repositories.
- Only validate request flow.
- Delegate immediately to services.

Services:

- Own business logic.
- Coordinate repositories.
- Coordinate transactions.
- Call queues.
- Call AI module.
- Never construct SQL.

Repositories:

- Own every SQL query.
- Own every Drizzle query.
- Never import services.
- Never import controllers.
- Never contain business logic.

Workers:

- Execute asynchronous jobs.
- Call repositories.
- Call AI module.
- Never call controllers.

---

# Repository Rules

Repositories are the only place allowed to access Drizzle.

Correct:

```
Controller
    ↓
Service
    ↓
Repository
    ↓
Drizzle
    ↓
PostgreSQL
```

Never:

```
Controller
    ↓
Drizzle
```

Never:

```
Service
    ↓
Drizzle
```

Every repository method has one responsibility.

Examples:

```
findById()

findNearby()

create()

update()

delete()

search()
```

---

# Drizzle Standards

- Drizzle only exists inside repositories.
- Prefer query builder.
- Raw SQL only when necessary.
- Parameterized queries only.
- Never concatenate SQL strings.
- Repository methods return typed objects.
- Services never build SQL.

---

# Module Boundaries

Modules communicate through services.

Never:

```
BusinessRepository
        ↓
ReviewRepository
```

Instead:

```
BusinessService
        ↓
ReviewService
        ↓
ReviewRepository
```

---

# Naming

Folders

```
kebab-case
```

Files

```
business.service.ts

search.repository.ts

review.controller.ts
```

Classes

```
PascalCase
```

Variables

```
camelCase
```

Database

```
snake_case
```

Constants

```
UPPER_SNAKE_CASE
```

Enums

```
PascalCase
```

---

# File Organization

One exported class per file.

One component per file.

Avoid barrel exports except UI primitives.

Keep related files together inside modules.

Never create "utils.ts" dumping grounds.

---

# Components

Component order:

```tsx
imports;

types;

component;

helpers;
```

Rules:

- Named exports only.
- No default exports.
- Props typed directly above component.
- No inline styles.
- Tailwind utilities only.
- Keep presentation separate from logic.

---

# API Standards

REST only.

Use:

```
GET

POST

PATCH

DELETE
```

Response format:

```ts
{
  success: (true, data);
}
```

Error format:

```ts
{
  success: (false, error);
}
```

Never return raw values.

---

# Validation

Frontend

- Zod

Backend

- class-validator DTOs

Rules

- Never trust client input.
- Validate every request.
- Validate UUIDs.
- Validate pagination.
- Validate search parameters.
- Server validation is always the source of truth.

---

# Authentication

Authentication

- JWT
- Refresh Tokens

Authorization

- Guards
- Roles
- PostgreSQL RLS

Never trust frontend roles.

Authorization must be enforced by backend.

---

# AI Module

Only the AI module may call OpenAI.

Never:

```
SearchService
        ↓
OpenAI
```

Always:

```
SearchService
        ↓
AiService
        ↓
OpenAI
```

Prompt templates belong inside the AI module.

Responses must always be validated.

Every request traced with Langfuse.

---

# BullMQ

Long-running work never executes inside HTTP requests.

Examples

- Embedding generation
- Review summaries
- LLM explanations

Workers

- Retry transient failures
- Log failures
- Never crash
- Be idempotent

---

# Error Handling

Every async function has proper error handling.

Never ignore errors.

Never use empty catch blocks.

Unexpected errors

- Log
- Trace
- Return safe message

User messages should never expose internals.

---

# Logging

Use structured logging.

Never log

- passwords
- JWTs
- API keys
- secrets

Include

- request id
- user id (when available)
- business id (when relevant)

---

# Database Standards

Plural tables.

```
users

businesses

reviews
```

Columns

```
created_at

updated_at

deleted_at
```

UUID primary keys.

Foreign keys everywhere appropriate.

Indexes on search columns.

---

# Transactions

Transactions belong inside services.

Repositories never decide transaction scope.

Examples

- Ownership approval
- Business deletion

All related writes succeed or fail together.

---

# Caching

Redis caches

- AI summaries
- Business details
- Popular searches

Never cache mutable user permissions.

Always invalidate affected keys after mutations.

---

# Security

Never trust client input.

Parameterized SQL only.

Helmet enabled.

Rate limiting enabled.

CORS explicitly configured.

Secrets only through ConfigModule.

Business services never read `process.env`.

HTTPS required in production.

---

# Environment Variables

Never hardcode

- secrets
- URLs
- API keys

Configuration always comes through

```
ConfigModule

↓

Typed Config Service
```

---

# Comments

Code should explain itself.

Comments explain

- why
- trade-offs
- architecture decisions

Never explain obvious code.

Never commit TODO comments.

---

# Imports

Always use path aliases.

Correct

```ts
import { BusinessService } from "@/business/business.service";
```

Avoid deep relative imports.

---

# Dependencies

Before installing a package ask

1. Can Next.js already do this?
2. Can NestJS already do this?
3. Can TypeScript solve this?
4. Is the dependency actively maintained?
5. Does it meaningfully simplify the project?

Avoid unnecessary dependencies.

---

# Testing

Every feature should be testable immediately.

Prefer

- Unit tests
- Integration tests
- E2E tests

Mock

- OpenAI
- Redis
- External APIs

Never mock business logic.

---

# Documentation

When implementation changes architecture:

- Update `architecture.md`

When implementation changes feature scope:

- Update `project-overview.md`

When implementation order changes:

- Update `build-plan.md`

When coding conventions change:

- Update `code-standards.md`

Documentation is considered part of the implementation.

---

# Invariants

These rules are never violated.

- Controllers never contain business logic.
- Controllers never import repositories.
- Services own business logic.
- Repositories own SQL.
- Services never build SQL.
- Drizzle only exists inside repositories.
- Only the AI module calls OpenAI.
- Long-running AI work always uses BullMQ.
- Workers never crash on recoverable failures.
- Every AI request is traced through Langfuse.
- Configuration is injected through ConfigModule.
- Business services never access `process.env`.
- Frontend never communicates directly with PostgreSQL.
- Frontend never communicates directly with Redis.
- Frontend never communicates directly with OpenAI.
- Every mutation validates input.
- Every public endpoint is authenticated or intentionally public.
- Every feature must conform to `architecture.md`.
