# Architecture

> This document defines the system architecture for the platform. It complements
> `build-plan.md` by describing **how** the system is structured rather than **when**
> features are implemented.

## 1. Technology Stack

| Layer         | Technology                      | Purpose                             |
| ------------- | ------------------------------- | ----------------------------------- |
| Frontend      | Next.js (App Router)            | UI, SSR, routing                    |
| Backend       | NestJS                          | REST API, business logic            |
| Database      | PostgreSQL + PostGIS + pgvector | Relational, geo, vector search      |
| ORM           | Drizzle ORM                     | Schema, migrations, type-safe SQL   |
| Cache / Queue | Redis + BullMQ                  | Caching and async jobs              |
| AI            | OpenAI                          | Embeddings, summaries, explanations |
| Auth          | JWT + Refresh Tokens            | Authentication                      |
| Validation    | Zod / class-validator           | Client & server validation          |
| Docs          | Swagger                         | OpenAPI                             |
| Observability | OpenTelemetry + Langfuse        | Tracing and AI telemetry            |
| UI            | Tailwind CSS + shadcn/ui        | Components                          |
| Language      | TypeScript (strict)             | Entire codebase                     |

Single shared platform (not multi-tenant). Ownership is modeled with `owner_id`, not `tenant_id`.

---

## 2. High-Level Architecture

```text
Next.js Frontend
        │
        ▼
 NestJS REST API
        │
 ┌──────┼────────────┐
 ▼      ▼            ▼
Postgres Redis     OpenAI
   │      │
   └──► BullMQ Workers
```

The frontend never talks directly to PostgreSQL, Redis, or OpenAI.

---

## 3. System Components

Infrastructure and application-level components, kept distinct:

| Component      | Kind             | Responsibility                                         |
| -------------- | ---------------- | ------------------------------------------------------ |
| NestJS API     | Application      | All business logic, routing, orchestration             |
| BullMQ Workers | Application      | Async processing — embeddings, summaries, explanations |
| PostgreSQL     | Infrastructure   | System of record                                       |
| PostGIS        | Infrastructure   | Geospatial extension on `businesses.location`          |
| pgvector       | Infrastructure   | Vector extension on `business_embeddings`              |
| Redis          | Infrastructure   | Cache store + BullMQ backing store                     |
| OpenAI API     | External service | Embeddings, GPT summaries, GPT explanations            |
| OpenTelemetry  | Infrastructure   | Distributed tracing                                    |
| Langfuse       | External service | AI-specific observability                              |

Application components contain logic and can be modified; infrastructure and external services are dependencies the application calls out to.

---

## 4. Layering Rules

```text
Frontend
   ↓
Controllers
   ↓
Services
   ↓
Repositories
   ↓
Drizzle ORM
   ↓
PostgreSQL
```

Services also depend on two side-channels outside the persistence stack:

```text
Services
   ↓
AI Module

Services
   ↓
Queue Module

Workers
   ↓
AI Module

Workers
   ↓
Repositories
```

### Dependency rules

- Controllers orchestrate only — no business logic, no direct repository access.
- Controllers never import repositories.
- Services contain business logic and are the only layer that calls the AI module or enqueues jobs.
- Repositories own all SQL. Cross-module data access goes through services, not by importing another module's repository.
- Repositories never import services.
- Workers call repositories and the AI module directly; workers never call controllers.
- Only the AI module calls OpenAI. No other module imports an AI client.
- Frontend never knows the database schema — it only knows the API's response shapes (via `packages/types`).

### Where Drizzle lives

```text
NestJS Service
      ↓
Repository
      ↓
Drizzle ORM
      ↓
PostgreSQL
```

Drizzle is only ever invoked from inside a repository. A service that needs data calls a repository method; it never constructs a query itself. This is what keeps SQL — including the combined PostGIS + pgvector queries — isolated to one layer instead of scattered across services.

---

## 5. Monorepo Structure

```text
apps/
  web/
  api/
    src/
      auth/
      users/
      business/
        business.controller.ts
        business.service.ts
        business.repository.ts
      reviews/
      search/
      ai/
      queue/
      admin/
      analytics/
      common/
packages/
  types/
context/
  architecture.md
  build-plan.md
```

Backend modules:

- auth
- users
- business
- reviews
- search
- ai
- queue
- admin
- analytics
- common

Each module owns its own controller, service, and repository, and is the only place that reads/writes its underlying table(s).

---

## 6. Core Database Schema (changable)

Core tables:

- users
- businesses
- business_embeddings
- ownership_claims
- reviews
- review_replies
- ai_summary_cache
- search_logs

`business_embeddings` intentionally stores one embedding per business today and may evolve later (e.g. toward a chunked, multi-row design) if content length or retrieval needs grow.

---

## 7. Search Architecture

```text
User Query
      │
Generate Query Embedding (cached when appropriate)
      │
Hybrid Retrieval
 ├─ pgvector
 ├─ Full Text Search
 └─ PostGIS
      │
Hybrid Ranking
      │
Metadata Explanation
      │
Return Results
```

Ranking formula:

```text
final_score =
0.45 * semantic_similarity +
0.25 * distance_score +
0.20 * rating_score +
0.10 * popularity_score
```

Weights are configuration values, not hardcoded, and are expected to be tuned using `search_logs` data (CTR, zero-result rate) over time.

### Reads vs. writes

Read operations are separated from write operations where practical. Search endpoints are optimized independently from mutation endpoints — search is a heavily-read, latency-sensitive path with its own retrieval and ranking logic, while business/review mutations go through standard create/update/delete service methods. This isn't full CQRS (no separate command/query buses, no event sourcing) — just a deliberate acknowledgment that the two paths have different performance and consistency needs, and are treated accordingly. This architecture intentionally separates read and write paths for optimization purposes.

---

## 8. AI Pipelines

### Embeddings

```text
Business Updated
      ↓
BullMQ
      ↓
OpenAI Embedding
      ↓
business_embeddings
```

### Review Summary

```text
Review Threshold
      ↓
BullMQ
      ↓
GPT Summary
      ↓
Redis + ai_summary_cache
```

### LLM Explanation Pipeline

Metadata explanations are the default.

Phase 5 upgrades the top results with GPT-generated natural language while falling back to metadata when unavailable.

---

## 9. Request Flows

### Search (sequence diagram)

```text
User
 │
 ▼
Next.js
 │
 ▼
Nest Controller
 │
 ▼
Search Service
 │
 ├──────────────► OpenAI        (embed query)
 │
 ├──────────────► PostgreSQL    (pgvector + FTS + PostGIS, via Repository)
 │
 ├──────────────► Redis          (cache check/write)
 │
 ▼
Rank Results
 │
 ▼
Log Analytics (async, non-blocking)
 │
 ▼
Return JSON
```

### Business Claim

```text
User
 ↓
Claim
 ↓
Pending Approval
 ↓
Admin Approval
 ↓
owner_id assigned
```

---

## 10. Background Jobs

- embedding-generation
- review-summary
- llm-explanation

Workers run in a separate process from the API, sharing the same Redis instance as the queue broker.

---

## 11. Caching

- AI summaries
- Business details
- Popular businesses
- Optional short-lived search cache

Redis also backs BullMQ. Cache keys and queue data are namespaced separately to avoid collisions.

---

## 12. Transactions

Operations that must execute atomically:

```text
Approve Ownership Claim
BEGIN
  Approve claim
  Update business.owner_id
  Reject other pending claims for the same business
COMMIT
```

```text
Delete Business
BEGIN
  Delete business_embeddings row
  Delete ai_summary_cache row
  Delete dependent reviews / review_replies (or cascade)
  Delete business row
COMMIT
  ↓
Invalidate Redis cache entries (post-commit)
```

Both flows live in the `business` module's service layer, wrapping the relevant repository calls in a single Drizzle transaction — never issued as separate, independently-committed statements.

---

## 13. API Conventions

- `GET` — reads
- `POST` — create / actions
- `PATCH` — partial updates
- `DELETE` — removal

REST naming:

```text
GET    /api/businesses
GET    /api/businesses/:id
POST   /api/businesses/:id/claim
POST   /api/businesses/:id/reviews
PATCH  /api/businesses/:id
DELETE /api/reviews/:id
```

All routes are prefixed with `/api` and versioned implicitly by module boundaries rather than a `/v1` prefix, for now — introduce versioning explicitly if a breaking change is ever needed.

---

## 14. Configuration

```text
.env
   ↓
ConfigModule
   ↓
Typed Config Service
   ↓
Injected everywhere
```

All configuration is provided through NestJS's `ConfigModule`, exposed via a typed config service. No business service should access `process.env` directly — this keeps config access type-checked and mockable in tests.

---

## 15. Security

Authentication and authorization are enforced at multiple layers to provide defense in depth.

### Authentication

- JWT access tokens
- Refresh tokens for session renewal
- Passwords hashed using bcrypt
- Authentication handled by the `auth` module

### Authorization

- Role-based authorization (`user`, `business_owner`, `administrator`)
- PostgreSQL Row-Level Security (RLS) enforces ownership at the database layer
- NestJS guards provide endpoint-level authorization before requests reach business logic

#### Row-Level Security (Step 04)

RLS is enabled with **FORCE ROW LEVEL SECURITY** on `reviews`, `businesses`, and `ownership_claims` so policies apply even when the API connects as the table owner.

Session context is set per transaction via PostgreSQL `set_config`:

| Setting | Purpose |
| ------- | ------- |
| `app.current_user_id` | Authenticated user's UUID |
| `app.user_role` | JWT role (`user`, `business_owner`, `administrator`) |
| `app.bypass_rls` | Explicit bypass flag for migrations, workers, or service paths |

Helper functions in the `app` schema (`app.rls_bypass()`, `app.current_user_id()`) centralize policy checks. Both use `current_setting(..., true)` so missing settings return `NULL` instead of throwing. Policies consult **`app.bypass_rls` only** — not JWT roles. The application sets `app.bypass_rls = true` for administrators, workers, importers, migrations, and other service paths that pass `{ bypass: true }`.

**Who calls `withRlsContext()`:** only services that touch RLS-protected tables (`ReviewService`, `BusinessService`, ownership flows, etc.). `AuthService` and other modules that hit non-RLS tables (`users`, `refresh_tokens`) use `database.db` directly — do not wrap every request in RLS context.

Repositories never call `set_config` or know RLS exists; they receive a Drizzle executor (`db` or transaction client) from the service.

`DatabaseService.withRlsContext()` opens a transaction, applies session variables via private `applyRlsContext()`, and passes the transaction client to the callback. Additional settings (audit id, request id, etc.) belong in `applyRlsContext()` only.

Policy summary:

- **reviews** — users mutate rows where `user_id` matches; published, non-deleted reviews are readable by anyone; bypass flag skips restrictions.
- **businesses** — active, non-deleted businesses are publicly readable; owners mutate rows where `owner_id` matches; inserts require bypass (admin/import paths).
- **ownership_claims** — users read and mutate their own claims; bypass flag required for admin claim approval.

Tables without RLS in Phase 1 (`users`, `refresh_tokens`, taxonomy lookups, etc.) are unaffected. Auth flows continue to use `database.db` directly.

Repository methods that participate in multi-table transactions will accept an optional `DbExecutor` (`db` or transaction client) — add the parameter when the first multi-write service flow lands (ownership approval, business deletion).

#### Deferred API and database hardening

Not required in Phase 1; add when the listed phase begins:

| Item | Phase | Notes |
| ---- | ----- | ----- |
| `{ success, data/error }` response envelope + global exception filter | Before frontend API integration (Step 05+) | Implement interceptor and filter together |
| URI versioning (`/api/v1/...`) | When a breaking public API change is needed | Routes use `/api/...` until then |
| `enableShutdownHooks()` | Phase 9 deployment | `DatabaseService.onModuleDestroy` already closes the pool |
| CORS | Phase 8 | Required when `apps/web` calls the API from the browser |
| Helmet, compression | Phase 8–9 | Production hardening |
| Cookie parser | Only if refresh tokens move to httpOnly cookies | Body-based refresh tokens today |
| `useContainer` for class-validator DI | When custom `@ValidatorConstraint` classes need services | Built-in decorators only today |
| Pool tuning (`max`, idle/connection timeouts) | Phase 9 | Env-driven; account for API + worker pools |
| Readiness health check (`SELECT 1`) | Phase 9 | `/api/health` is liveness-only today |
| Pool `error` event logging | Phase 7–9 | Structured log once OpenTelemetry lands |
| Bcrypt rounds env config | Phase 9 | Hardcoded 12 rounds in `AuthService` today |
| Per-session logout (`logoutCurrentSession`) | When refresh-in-cookie or multi-device UX ships | `logout` revokes all refresh tokens today |

### Input Validation

- `class-validator` on every NestJS DTO
- Zod validation on frontend forms
- Server-side validation is always treated as the source of truth

### API Protection

- Helmet for secure HTTP headers
- Rate limiting on authentication and AI/search endpoints
- CORS configured explicitly for approved frontend origins
- HTTPS required in production

### Secrets & Configuration

- All secrets provided through environment variables
- Configuration injected via NestJS `ConfigModule`
- Business services never access `process.env` directly

---

## 16. Observability

OpenTelemetry:

- API latency
- DB queries
- Redis
- Queue jobs

Langfuse:

- Prompt versions
- Tokens
- Cost
- Latency

search_logs:

- CTR
- Zero-result searches
- Search latency

---

## 17. Error Handling

```text
Recoverable
   ↓
Retry via BullMQ
   ↓
Log
   ↓
Continue

Validation
   ↓
400

Unauthorized
   ↓
401

Unexpected
   ↓
500
   ↓
Trace
   ↓
OpenTelemetry / Langfuse (for AI-call failures specifically)
```

This mapping is applied consistently across every module — a service should never invent its own status code convention or swallow an error silently. Recoverable failures (rate limits, transient API errors) are retried by BullMQ's built-in retry/backoff; anything left unhandled after retries exhausts is logged and surfaces as a failed job, never a crashed worker process.

---

## 18. Architecture Decisions

- Single shared platform, not multi-tenant
- PostgreSQL + PostGIS + pgvector as one database, not three separate systems
- One embedding per business, revisited only if retrieval needs grow
- Row-Level Security implemented from day one, not retrofitted
- Metadata-based explanations ship first; LLM enhancement is a later phase with fallback
- WebSockets deferred to Future Enhancements — not required for MVP functionality
- Drizzle ORM chosen over TypeORM for raw-SQL flexibility on combined geo/vector queries
- Repository layer inserted between Service and Drizzle to isolate SQL from business logic
- Services coordinate transactions across one or more repository calls; repositories themselves remain transaction-agnostic.
- `apps/web` + `apps/api` monorepo, sharing only `packages/types`

---

## 19. Invariants

- Controllers never contain business logic.
- Controllers never import repositories.
- Repositories own all SQL and are never imported by other repositories' domains.
- Repositories never import services.
- Only the AI module calls OpenAI.
- Embeddings are generated only through the `embedding-generation` BullMQ queue, never inline in a request handler.
- Search combines vector, keyword, and geospatial retrieval in a single query — never merged from separate round trips in application code.
- BullMQ workers always catch, log, and retry recoverable failures. Failed AI requests must never crash the worker process.
- Every AI request is traced through Langfuse, including prompt version and cost.
- A business's `owner_id` is only ever set through the ownership claim approval transaction — never via a generic business-update endpoint.
- Ownership approval and business deletion run as single database transactions, never as separate independently-committed writes.
- No service reads `process.env` directly — configuration is always injected via the typed config service.
- Frontend never talks directly to PostgreSQL, Redis, or OpenAI — every access goes through the NestJS API.
