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

- **Config:** `apps/api/drizzle.config.ts` — PostgreSQL dialect, schema at `src/database/schema/index.ts`, migrations output to `apps/api/drizzle/`. Reuses `envSchema` from `src/config/env.schema.ts`; loads `.env` via `dotenv/config` for CLI runs.
- **Runtime client:** global `DatabaseModule` exports `DatabaseService` — inject it in repositories and use `.db` (typed Drizzle client) or `.pool` (node-postgres `Pool`). Schema uses `casing: "snake_case"`.
- **Schema layout:** one file per table under `src/database/schema/` (`users.ts`, `businesses.ts`, …), shared helpers in `columns.ts` / `enums.ts` / `geometry.ts`, relations in `relations.ts`, barrel export in `index.ts`.
- **CLI scripts** (run from repo root with `--filter api`):
  - `pnpm --filter api db:generate --name <migration_name>`
  - `pnpm --filter api db:migrate`
  - `pnpm --filter api db:studio`
- **Prerequisite:** Docker Postgres must be running (`docker compose up -d`). Use the port in `DATABASE_URL` (default **5434** on the host — avoids conflict with a native Postgres on 5432).

## Initial schema (build-plan 02)

Tables: `users`, `businesses`, `business_embeddings`, `ownership_claims`, `reviews`, `review_replies`, `search_logs`, `amenities`, `categories`, `business_amenities`, `business_categories`, `refresh_tokens`.

Taxonomy: canonical amenity and category slugs live in lookup tables; businesses link via junction tables (many-to-many). Migration `0001_business_taxonomy_and_amenities` seeds MVP slugs aligned with `product-model.md` search examples (Wi-Fi, parking, outdoor seating, etc.). Embedding generation aggregates joined labels — see `project-overview.md`.

Extensions (`postgis`, `vector`) are enabled by `docker/postgres/init/01-extensions.sql` on first container init — not in Drizzle migrations.

Special columns:

- `businesses.location` — `geometry(Point, 4326)` via custom type in `geometry.ts`; GiST index.
- `business_embeddings.embedding` — `vector(1536)` (OpenAI `text-embedding-3-small`); HNSW cosine index; one row per business (`business_id` unique).

## Migration workflow

1. Edit schema under `src/database/schema/`.
2. Ensure Docker Postgres is up and `apps/api/.env` `DATABASE_URL` points at the Docker instance (not native Postgres on 5432).
3. Generate: `pnpm --filter api db:generate --name <descriptive_name>`.
4. Review SQL in `apps/api/drizzle/<timestamp>_<name>.sql`.
5. Apply: `pnpm --filter api db:migrate`.
6. Commit schema + generated migration + `drizzle/meta/` together.

Never use `drizzle-kit push` against shared or production databases.

## Rollback procedures

Drizzle Kit does not auto-rollback. Use one of:

| Scenario | Procedure |
| -------- | --------- |
| **Dev — reset everything** | `docker compose down -v`, `docker compose up -d`, `pnpm --filter api db:migrate` |
| **Dev — undo last migration only** | Write and run manual down SQL (reverse the migration file), then delete the row from `drizzle.__drizzle_migrations` for that migration, or reset volumes as above |
| **Production** | Restore from backup; do not run ad-hoc down SQL without a reviewed rollback script |

Before applying migrations in any shared environment, review generated SQL and take a backup.

## Rules

- Drizzle exists only inside repositories.
- Services never write SQL.
- Repositories never contain business logic.

---

# PostgreSQL

**Purpose**

Primary database.

## Project Pattern

- **Runtime:** Docker Compose service `postgres` — custom PG18 image with PostGIS + pgvector (`docker/postgres/Dockerfile`).
- **Host port:** `5434` by default (mapped to container `5432`). Native Postgres often binds `localhost:5432`; always verify `DATABASE_URL` hits Docker, not the host install.
- **Extensions:** `postgis`, `vector` — created on first DB init via `docker/postgres/init/01-extensions.sql`.
- **Connection:** `DATABASE_URL` in `apps/api/.env` — consumed by `DatabaseService` (runtime) and `drizzle.config.ts` (CLI).

## Browsing data (dev)

Postgres runs in Docker but is reachable on the host at port **5434** — any standard client can connect.

| Tool | How |
| ---- | --- |
| **Drizzle Studio** (project default) | `pnpm --filter api db:studio` — opens a web UI for tables/rows using the Drizzle schema. Requires Docker Postgres up and `apps/api/.env` set. |
| **pgAdmin / DBeaver / TablePlus / Postico** | Connect to `localhost:5434`, database `localscout`, user/password from root `.env` (defaults `localscout` / `localscout`). |
| **psql** | `docker exec -it localscout-postgres psql -U localscout -d localscout` |

Drizzle Studio is schema-aware and lightweight; pgAdmin-style tools are better for ad-hoc SQL and ER diagrams. No extra Docker service is required unless you prefer pgAdmin in Compose.

## Schema conventions

- Plural snake_case table names; UUID primary keys; `created_at` / `updated_at` / `deleted_at` where applicable (see `code-standards.md`).
- Foreign keys indexed; search/geo/vector columns indexed (GiST for `location`, HNSW for `embedding`).
- Enums: `user_role`, `ownership_claim_status`, `review_status`.

Row-Level Security policies are in migration `0003_row_level_security.sql` (Step 04).

---

# NestJS

**Purpose**

Backend application framework.

## Project Pattern

- **App:** `apps/api` — NestJS 11, TypeScript 6.0.2 (Nest CLI requirement; web/types use TS 7).
- **Build:** SWC via `nest-cli.json` (`builder: swc`, `typeCheck: true`); output at `dist/src/main.js`.
- **Global prefix:** `/api` — all routes (e.g. `GET /api/health`).
- **Swagger:** `/api/docs` — bootstrapped in `src/main.ts`.
- **Config:** `ConfigModule.forRoot` with Zod-validated `envSchema` (`src/config/env.schema.ts`) loaded via `configuration.ts`. Inject `ConfigService<Env, true>` — **never** read `process.env` in business code.
- **Database:** global `DatabaseModule` exports `DatabaseService` (`src/database/database.service.ts`). Inject `DatabaseService` and use `.db` / `.pool` — no DI tokens.
- **Env:** copy `apps/api/.env.example` → `.env` (gitignored). Ensure `DATABASE_URL` uses the Docker Postgres port (default `5434`).
- **Scripts:** `dev`, `build`, `typecheck`, `lint`, `db:generate`, `db:migrate`, `db:studio`.
- **Deferred bootstrap** (documented in `architecture.md`): global response envelope, URI versioning, shutdown hooks, CORS, Helmet, compression, cookie parser, `useContainer` — not wired in `main.ts` during Phase 1.

## Auth module

- **Module:** `src/auth/` — register, login, refresh, logout, and `GET /auth/me`.
- **Users data access:** `src/users/users.repository.ts` — email lookup and user creation; exported via `UsersModule`.
- **Refresh tokens:** `src/auth/auth.repository.ts` — opaque tokens stored as SHA-256 hashes in `refresh_tokens`; rotated on refresh, revoked on logout.
- **Auth transactions:** `register` wraps user insert + refresh token insert in one transaction. `refresh` atomically revokes via `UPDATE ... WHERE revoked_at IS NULL RETURNING` then inserts the replacement token in the same transaction — concurrent refresh races yield one success.
- **Email normalization:** repositories lowercase email on every lookup and insert; services normalize before existence checks.
- **Passwords:** bcrypt (12 rounds) in `AuthService`; never log tokens or password hashes.
- **JWT access token payload:** `{ sub, email, role }` — validated by `JwtStrategy`; short-lived (default `15m`).
- **Global guards:** `JwtAuthGuard` (Passport JWT) + `RolesGuard` registered as `APP_GUARD` in `AuthModule`. Routes opt out with `@Public()` from `src/common/decorators/public.decorator.ts`. Role checks use `@Roles('administrator')` from `src/auth/decorators/roles.decorator.ts`.
- **Authenticated request user:** inject with `@CurrentUser()` — shape `{ id, email, role }`.
- **Env:** `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET` (min 32 chars), `JWT_ACCESS_EXPIRES_IN`, `JWT_REFRESH_EXPIRES_IN` in `env.schema.ts`.
- **Swagger:** Bearer auth enabled in `main.ts`; use **Authorize** in `/api/docs` for protected routes.
- **Shared types:** `@localscout/types` exports `AuthResponse`, `AuthUser`, `UserRole`.
- **Deferred auth hardening:** bcrypt rounds env config (`BCRYPT_ROUNDS`), per-session logout vs logout-all — add when product requires (see `architecture.md` deferred table).

## Row-Level Security

- **Migration:** `apps/api/drizzle/0003_row_level_security.sql` — enables RLS on `reviews`, `businesses`, `ownership_claims` with `FORCE ROW LEVEL SECURITY`.
- **Session context:** `DatabaseService.withRlsContext()` — transaction-local `set_config(..., true)` via private `applyRlsContext()`. **Only** services touching RLS-protected tables call this; auth and other non-RLS modules use `database.db` directly.
- **Bypass:** pass `{ bypass: true }` for workers, importers, migrations; `{ role: 'administrator' }` also sets bypass at the app layer. PostgreSQL policies check `app.bypass_rls` only — not JWT roles.
- **Auth tables:** `users` and `refresh_tokens` have no RLS — auth repositories keep using `database.db` directly.
- **RLS-protected repositories:** no RLS awareness — services pass the transaction client from `withRlsContext()` as `DbExecutor` when needed.
- **Transactions:** services own `db.transaction()` scope; repositories accept optional `executor: DbExecutor = this.database.db` on methods that join multi-write flows (add when needed — ownership approval, business deletion).
- **Deferred database ops:** pool tuning, pool error logging, readiness DB ping — Phase 7–9 (see `architecture.md`).

---

# Next.js

**Purpose**

Frontend framework.

## Project Pattern

- **App Router** under `apps/web/app/` (no `src/` directory).
- **Server Components by default**; add `"use client"` only when hooks or browser APIs are required.
- **Root layout** (`app/layout.tsx`): loads fonts via `next/font/google`, imports `globals.css`, wraps children in `Providers`.
- **Monorepo:** `next.config.ts` sets `outputFileTracingRoot` and `turbopack.root` to the repo root; `experimental.useTypeScriptCli: true` for TypeScript 7 build checks.
- **Path alias:** `@/*` → `apps/web/*` (see `tsconfig.json`).
- **Env:** copy `apps/web/.env.example` → `.env.local`; public API URL via `NEXT_PUBLIC_API_URL`.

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

- **Tailwind CSS v4** via `@tailwindcss/postcss` (`postcss.config.mjs`).
- **All design tokens** live in `apps/web/app/globals.css` using `@theme` — never in `tailwind.config.ts`.
- Token names and architecture: `context/ui-tokens.md`.
- Use semantic utilities (`bg-paper`, `text-on-surface`, `font-display`) — never raw Tailwind palette classes or hardcoded hex.
- Token CSS variable syntax: `context/ui-registry.md` → CSS variable utilities.
- shadcn/ui adapter variables in `:root` map onto semantic tokens; see `context/ui-registry.md`.

---

# shadcn/ui

**Purpose**

UI component library.

## Project Pattern

- Initialized in `apps/web/components.json` (style: `new-york`, RSC enabled, CSS variables mode, Tailwind v4).
- Add components from `apps/web`: `pnpm dlx shadcn@latest add <component>`.
- Components install to `components/ui/`; shared helper at `lib/utils.ts` (`cn()`).
- Theme uses LocalScout semantic tokens via the adapter in `globals.css` — do not replace with shadcn default palette.
- Mapping table: `context/ui-registry.md` → shadcn token adapter.

---

# TanStack Query

**Purpose**

Client-side server-state caching.

## Project Pattern

- `QueryClientProvider` lives in `apps/web/components/providers.tsx`.
- Import `Providers` from the root layout only — do not create additional query clients in feature code.
- Default options: 60s stale time, no refetch on window focus (tuned when API wiring begins).

---

# Biome

**Purpose**

Monorepo-wide lint and format (replaces ESLint + Prettier).

## Project Pattern

- Root config: `biome.json` — applies to `apps/*` and `packages/*`.
- Scripts: `pnpm run lint` (Turbo → per-package `biome check`), `pnpm run format` (`biome format --write .`).
- CSS: `css.parser.tailwindDirectives: true` for Tailwind v4 `@theme` in `globals.css`.
- **TypeScript 7:** Biome uses its own parser and does not import the `typescript` package JS API. Next.js build uses `experimental.useTypeScriptCli: true` because TS 7 removed `lib/typescript.js`.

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
