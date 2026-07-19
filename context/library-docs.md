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

- **Config:** `apps/api/drizzle.config.ts` — PostgreSQL dialect, schema at `src/database/schema/index.ts`, migrations output to `drizzle/`.
- **Runtime client:** `DatabaseModule` provides `DRIZZLE` (and `PG_POOL`) via `AppConfigService.databaseUrl`.
- **CLI scripts** (run from repo root with `--filter api`):
  - `pnpm --filter api db:generate`
  - `pnpm --filter api db:migrate`
  - `pnpm --filter api db:studio`
- **No schema in Phase 1** — tables arrive in build-plan item 02.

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

- **App:** `apps/api` — NestJS 11, TypeScript 6.0.2 (Nest CLI requirement; web/types use TS 7).
- **Build:** SWC via `nest-cli.json` (`builder: swc`, `typeCheck: true`); output at `dist/src/main.js`.
- **Global prefix:** `/api` — all routes (e.g. `GET /api/health`).
- **Swagger:** `/api/docs` — bootstrapped in `src/main.ts`.
- **Config:** `AppConfigModule` + `AppConfigService` under `src/common/config/` — Zod-validated env on boot; **never** read `process.env` outside config layer.
- **Database tooling:** Drizzle client via `DatabaseModule` (`DRIZZLE` token); schema placeholder at `src/database/schema/index.ts` until build-plan item 02.
- **Env:** copy `apps/api/.env.example` → `.env` (gitignored).
- **Scripts:** `dev`, `build`, `typecheck`, `lint`, `db:generate`, `db:migrate`, `db:studio`.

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
