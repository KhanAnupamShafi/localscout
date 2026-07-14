# Progress Tracker

Track implementation progress for the LocalScout project.

This document is the implementation log for the project. It complements
`build-plan.md` by recording **what has actually been completed**, **what is
currently in progress**, and **implementation decisions made during
development**.

Update this file whenever a feature is completed.

---

# Status Key

| Symbol | Meaning     |
| ------ | ----------- |
| ⬜     | Not started |
| 🔄     | In progress |
| ✅     | Completed   |
| ❌     | Blocked     |
| ⏸️     | Deferred    |

---

# Current Status

**Current Phase:** Phase 1 — Foundation

**Current Task:**
Monorepo scaffold

**Last Completed:**
None

**Next Task:**
Next.js App Router setup

**Overall Progress:**
0%

---

# Phase 1 — Foundation

| Task                     | Status |
| ------------------------ | ------ |
| Monorepo scaffold        | ⬜     |
| Next.js App Router setup | ⬜     |
| NestJS API setup         | ⬜     |
| Docker Compose           | ⬜     |
| PostgreSQL + Redis       | ⬜     |
| Enable pgvector          | ⬜     |
| Enable PostGIS           | ⬜     |
| Initial database schema  | ⬜     |
| Drizzle migrations       | ⬜     |
| JWT Authentication       | ⬜     |
| Refresh Tokens           | ⬜     |
| Role-based Authorization | ⬜     |
| PostgreSQL RLS           | ⬜     |
| Homepage (mock data)     | ⬜     |

---

# Phase 2 — Business Discovery

| Task                            | Status |
| ------------------------------- | ------ |
| Search UI (mock data)           | ⬜     |
| Business Details UI (mock data) | ⬜     |
| Business CRUD                   | ⬜     |
| CSV Import                      | ⬜     |
| Business Embeddings             | ⬜     |
| Embedding Queue                 | ⬜     |
| Hybrid Search                   | ⬜     |
| Search Ranking                  | ⬜     |
| Search Pagination               | ⬜     |
| Search Analytics                | ⬜     |
| Metadata Match Explanations     | ⬜     |

---

# Phase 3 — Reviews

| Task                    | Status |
| ----------------------- | ------ |
| Create Review           | ⬜     |
| Edit Review             | ⬜     |
| Delete Review           | ⬜     |
| Review Replies          | ⬜     |
| Review Moderation       | ⬜     |
| AI Review Summary Queue | ⬜     |
| AI Summary Cache        | ⬜     |

---

# Phase 4 — Business Ownership

| Task                        | Status |
| --------------------------- | ------ |
| Ownership Claims            | ⬜     |
| Admin Claim Review          | ⬜     |
| Ownership Approval Workflow | ⬜     |
| Owner Dashboard             | ⬜     |
| Business Editing            | ⬜     |
| Review Management           | ⬜     |
| Business Analytics          | ⬜     |

---

# Phase 5 — AI Features

| Task                    | Status |
| ----------------------- | ------ |
| LLM Search Explanations | ⬜     |
| Metadata Fallback       | ⬜     |

---

# Phase 6 — Administration

| Task                 | Status |
| -------------------- | ------ |
| Admin Dashboard      | ⬜     |
| Business Management  | ⬜     |
| Review Management    | ⬜     |
| Ownership Management | ⬜     |
| Search Analytics     | ⬜     |
| AI Usage Dashboard   | ⬜     |

---

# Phase 7 — Observability

| Task                 | Status |
| -------------------- | ------ |
| Search Analytics     | ⬜     |
| OpenTelemetry        | ⬜     |
| Langfuse Integration | ⬜     |

---

# Phase 8 — Security & Performance

| Task                    | Status |
| ----------------------- | ------ |
| Redis Caching           | ⬜     |
| Input Validation        | ⬜     |
| Rate Limiting           | ⬜     |
| Helmet                  | ⬜     |
| CORS                    | ⬜     |
| Content Security Policy | ⬜     |
| Swagger Documentation   | ⬜     |

---

# Phase 9 — Deployment

| Task                     | Status |
| ------------------------ | ------ |
| Docker Images            | ⬜     |
| Production Configuration | ⬜     |
| Worker Deployment        | ⬜     |
| Health Checks            | ⬜     |
| Production Verification  | ⬜     |

---

# Future Enhancements

These are intentionally out of scope for the MVP.

| Feature               | Status |
| --------------------- | ------ |
| WebSockets            | ⏸️     |
| Conversational Search | ⏸️     |
| Personalized Ranking  | ⏸️     |
| Image Search          | ⏸️     |
| AI Moderation         | ⏸️     |
| Local LLM Support     | ⏸️     |

---

# Build Decisions

Record implementation decisions that are made during development and are not yet reflected in the permanent documentation.

Example:

| Date       | Decision                                                                      |
| ---------- | ----------------------------------------------------------------------------- |
| YYYY-MM-DD | Search ranking weights moved to configuration instead of hardcoded constants. |

Once a decision becomes permanent architecture, move it into
`architecture.md` and remove it from this section.

---

# Blockers

Record anything preventing progress.

Example:

| Date       | Blocker                    | Status |
| ---------- | -------------------------- | ------ |
| YYYY-MM-DD | Waiting for OpenAI API key | Open   |

---

# Notes

Temporary implementation notes, workarounds, migration reminders, or follow-up items.

This section should remain short.

If a note becomes a permanent rule, move it into:

- `architecture.md`
- `code-standards.md`
- `project-overview.md`

rather than leaving it here.

---

# Completion Checklist

Before marking a task as complete, verify that:

- Implementation is complete.
- Feature works end-to-end.
- No TypeScript or lint errors.
- Documentation has been updated if required.
- Relevant tests have been added or updated.
- Progress Tracker has been updated.

Only then change the task status to **✅ Completed**.
