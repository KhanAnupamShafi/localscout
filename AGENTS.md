# AGENTS.md

This is the **LocalScout** monorepo.

LocalScout is an AI-powered local business discovery platform inspired by Yelp and Google Maps. It combines semantic vector search, PostgreSQL full-text search, and PostGIS geospatial search to support natural-language business discovery.

This file is the **entry point** for AI agents working in this repository.

Its purpose is to explain:

- what to read before writing code,
- how to work within this repository,
- which project rules must never be violated.

This file intentionally **does not duplicate** the project's architecture, coding standards, UI conventions, or implementation details.

If any information here conflicts with a document inside `context/`, **the context document is always the source of truth.**

---

# Source of Truth

When multiple documents overlap, follow them in this order:

1. The user's request
2. `context/architecture.md`
3. `context/code-standards.md`
4. `context/build-plan.md`
5. Other documents inside `context/`
6. `AGENTS.md`

`AGENTS.md` explains **how to work in this repository**. It does not replace or override the project's documentation.

---

# Required Reading

Read these files **in this exact order** before implementing anything.

1. `context/project-overview.md`
2. `context/architecture.md`
3. `context/ui-tokens.md`
4. `context/ui-rules.md`
5. `context/ui-registry.md`
6. `context/code-standards.md`
7. `context/library-docs.md`
8. `context/build-plan.md`
9. `context/progress-tracker.md`

For the **first implementation in a session**, read all of them.

For later work, re-read the documents relevant to the area being modified.

Never rely solely on memory from previous sessions.

---

# Working Workflow

Every implementation follows this workflow.

1. Understand the requested feature.
2. Verify it belongs to the current phase in `context/build-plan.md`.
3. Read the relevant sections of `context/architecture.md`.
4. Review applicable rules in `context/code-standards.md`.
5. If third-party libraries are involved, review `context/library-docs.md`.
6. Implement **only** the requested scope.
7. Verify the feature works end-to-end.
8. Update any affected documentation.
9. Update `context/progress-tracker.md`.
10. Update `context/ui-registry.md` if reusable UI patterns changed.
11. Stop.

Never implement future phases.

Never expand scope without being asked.

---

# Repository Rules

These rules apply throughout the repository.

- Update `context/progress-tracker.md` after every completed feature.
- Update `context/ui-registry.md` whenever reusable UI components, patterns, or design variants are added or modified.
- Before using any third-party library, load its installed project skill (if available), then read `context/library-docs.md`.
- Prefer project documentation over memory, especially for rapidly evolving frameworks and libraries.
- Never duplicate information already maintained in another context document. Update the appropriate document instead.
- Keep changes focused on the requested feature.
- Avoid unrelated refactoring unless explicitly requested.

If the same implementation issue persists after one unsuccessful correction attempt:

1. Stop making incremental fixes.
2. Determine whether the issue is:
   - a targeted bug,
   - a polluted session,
   - a wrong implementation approach,
   - or an architecture violation.
3. If available, use `/recover` before attempting another implementation.

---

# Engineering Principles

Always:

- Think before implementing.
- Follow documented architecture.
- Prefer consistency over cleverness.
- Prefer simple, readable solutions.
- Reuse existing project patterns.
- Keep functions small and focused.
- Keep modules cohesive.
- Handle failures gracefully.
- Keep every feature independently testable.
- Keep documentation synchronized with implementation.

Never:

- Invent architecture.
- Invent APIs.
- Invent database schema.
- Invent project conventions.
- Introduce unnecessary abstractions.
- Add dependencies without justification.
- Modify unrelated code.
- Implement future roadmap items.
- Optimize prematurely.

When multiple valid implementations exist, choose the one most consistent with the existing architecture.

---

# Rules That Never Change

These are repository-wide invariants.

Never:

- Place business logic inside controllers.
- Access the database outside repositories.
- Build SQL inside services.
- Import repositories into controllers.
- Bypass documented module boundaries.
- Call OpenAI outside the AI module.
- Execute long-running AI work inside HTTP requests.
- Bypass BullMQ for asynchronous AI pipelines.
- Split documented atomic transactions.
- Trust client-side validation or authorization.
- Read `process.env` directly from business services.
- Expose secrets or internal exceptions.
- Allow the frontend to communicate directly with PostgreSQL, Redis, or OpenAI.
- Introduce undocumented architectural patterns.

For the complete architectural rules, always refer to:

- `context/architecture.md`
- `context/code-standards.md`

---

# UI Rules

When modifying frontend components:

- Follow `context/ui-rules.md`.
- Use design tokens from `context/ui-tokens.md`.
- Reuse patterns from `context/ui-registry.md`.
- Never introduce a new design pattern when an existing one already exists.
- Keep components consistent with the established design system.
- Never use hardcoded hex values.
- Never use raw Tailwind color classes.

---

# Third-Party Libraries

Before using any external library:

1. Load the appropriate project skill (if available).
2. Read `context/library-docs.md`.
3. Follow project-specific integration patterns.
4. Consult official documentation when necessary.

Never assume library APIs from memory.

Library APIs evolve frequently.

---

# Documentation

Documentation is part of every implementation.

Whenever implementation changes documented behavior, update the corresponding document **in the same change**.

| Change             | Update                                                                  |
| ------------------ | ----------------------------------------------------------------------- |
| Product scope      | `context/project-overview.md`                                           |
| Architecture       | `context/architecture.md`                                               |
| UI design          | `context/ui-tokens.md`, `context/ui-rules.md`, `context/ui-registry.md` |
| Coding conventions | `context/code-standards.md`                                             |
| Library usage      | `context/library-docs.md`                                               |
| Development order  | `context/build-plan.md`                                                 |
| Completed work     | `context/progress-tracker.md`                                           |

Never leave documentation behind implementation.

---

# Available Skills

Use these whenever appropriate.

| Skill               | Purpose                                                           |
| ------------------- | ----------------------------------------------------------------- |
| `/architect`        | Before implementing complex features or architectural work        |
| `/imprint`          | After creating reusable UI components to capture project patterns |
| `/review`           | Before demos, pull requests, or validating implementation quality |
| `/recover`          | Diagnose implementation failures before attempting another fix    |
| `/remember save`    | Save long-running implementation context                          |
| `/remember restore` | Restore context for multi-session work                            |

---

# Scope Discipline

Implement only what is requested.

Do not:

- refactor unrelated code,
- upgrade dependencies without reason,
- introduce new architecture,
- optimize prematurely,
- implement future roadmap items,
- expand the requested scope.

Keep changes focused, incremental, and easy to review.

---

# When Unsure

If something is unclear:

1. Read `context/architecture.md`.
2. Read `context/code-standards.md`.
3. Read `context/library-docs.md` if a library is involved.
4. Check existing project implementations.
5. Prefer the simpler solution.
6. Ask for clarification rather than inventing a new design.

Never guess when the decision affects:

- architecture,
- security,
- data integrity,
- transactions,
- public APIs,
- AI pipelines.

---

# Definition of Done

A feature is complete only when:

- It follows the documented architecture.
- It follows the coding standards.
- It matches the current phase in `context/build-plan.md`.
- It is fully implemented.
- It has been tested or verified.
- Documentation has been updated where necessary.
- `context/progress-tracker.md` has been updated.
- `context/ui-registry.md` has been updated if reusable UI patterns changed.
- No unrelated code was modified.

Only then move to the next task.
