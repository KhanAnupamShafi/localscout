# UI Rules

This document defines **how LocalScout's design system is applied**.

It governs design decisions, interaction principles, and implementation workflow.

It does **not** define design values (`ui-tokens.md`) or reusable component implementations (`ui-registry.md`).

Whenever guidance depends on the structure or styling of a reusable component, it belongs in `ui-registry.md`.

---

# Purpose

LocalScout is a **wayfinding application**.

The interface should help users:

- discover businesses
- compare options quickly
- understand recommendations
- make confident decisions
- navigate naturally

Prioritize clarity over decoration.

Every design decision should reduce cognitive load.

---

# Design System Architecture

```
DESIGN.md
    ↓
Brand philosophy, visual identity, principles

ui-tokens.md
    ↓
Token names, architecture, globals.css values

ui-rules.md
    ↓
When to use tokens, layout, interaction, a11y

ui-registry.md
    ↓
Reusable component implementations
```

Each document has a single responsibility.

Never duplicate information between them.

---

# Decision Workflow

Before implementing UI:

1. Read `ui-tokens.md`.
2. Read this document.
3. Check `ui-registry.md` for an existing pattern.
4. Reuse an existing pattern whenever possible.
5. Create a new reusable pattern only if none exists.
6. Document every new reusable pattern in `ui-registry.md`.

Never implement reusable UI directly inside pages without first checking the registry.

---

# Design Principles

Every interface should optimize for:

- Navigation before decoration
- Information before ornamentation
- Consistency before originality
- Simplicity before density
- Recognition before memorization
- Progressive disclosure over overwhelming users

If a design choice increases visual complexity without improving usability, simplify it.

---

# Layout Rules

- Use the layout constraints defined in `ui-tokens.md`.
- Use spacing tokens exclusively.
- Maintain consistent vertical rhythm.
- Align related content to a shared grid.
- Prefer whitespace over excessive borders.
- Compose layouts from existing patterns instead of inventing page-specific structures.
- Introduce a new layout pattern only when an existing one cannot satisfy the requirement.

---

# Density Tiers

Layout presets for different product contexts. These are not tokens — they describe how spacing tokens combine per screen type.

| Tier        | Context           | Section gap  | Card gap     | Base surface    |
| ----------- | ----------------- | ------------ | ------------ | --------------- |
| `consumer`  | Discovery, search | `spacing-xl` | `spacing-lg` | `paper`         |
| `dashboard` | Owner dashboard   | `spacing-lg` | `spacing-md` | `surface`       |
| `admin`     | Administration    | `spacing-md` | `spacing-sm` | `admin-surface` |

- Apply one tier per view. Do not mix tiers within a single screen.
- Mobile: single column, `margin-mobile` side margins.
- Desktop: 12-column fluid grid, 24px gutters, capped at `desktop-max-width`.

---

# Responsive Design

Design desktop-first, then adapt downward.

Always:

- collapse layouts before shrinking components
- preserve readability over density
- avoid horizontal scrolling
- keep primary actions visible
- follow breakpoints defined in `ui-tokens.md`

Reusable responsive behaviors belong in `ui-registry.md`, not individual pages.

---

# Typography

Typography communicates hierarchy—not decoration.

Use the typography roles defined in `ui-tokens.md`.

Never:

- mix font families within one element
- use typography to create visual noise
- create custom text styles when an existing hierarchy already exists

Hierarchy should come from:

- size
- spacing
- weight

—not additional colors.

---

# Color

Always use semantic tokens from `ui-tokens.md`. Brand semantics and color philosophy are defined in `DESIGN.md`.

Never:

- hardcode colors
- use decorative color
- invent new semantic meanings for existing colors
- combine `primary` and `tertiary` on the same element
- use `secondary` or `tertiary` for selection states — use `primary`

Status and meaning must never rely on color alone.

Always pair status with text, icons, badges, or another accessible indicator.

---

# Spacing

Use only spacing tokens.

Never introduce arbitrary spacing values to adjust alignment.

If the spacing scale feels insufficient, reconsider the layout before introducing a new token.

---

# Components

Before creating any component:

1. Search `ui-registry.md`.
2. Reuse an existing component whenever appropriate.
3. Extend an existing component before creating a new one.
4. Create a new reusable component only when necessary.
5. Document it immediately.

Avoid creating one-off component variations.

Prefer composition over duplication.

---

# Interaction

Interactive components should behave consistently across the application.

Reusable interactive components should define:

- default
- hover
- active
- focus
- disabled
- loading
- success
- error
- empty

State behavior should remain predictable regardless of component type.

If an interaction pattern changes, update the reusable component instead of overriding individual instances.

---

# Motion

Motion should communicate:

- state
- hierarchy
- continuity

Never animate purely for decoration.

Use motion tokens defined in `ui-tokens.md`.

- Standard transitions: `duration-fast` or `duration-normal`
- Signature animations (e.g. Match Stub tear-off): `duration-normal`, 2px vertical shift maximum
- No animation may exceed `duration-slow`
- When `prefers-reduced-motion` is active, all motion tokens resolve to `duration-instant`

Animations should never delay interaction.

---

# Forms

Forms should minimize effort and prevent mistakes.

Always:

- group related inputs
- use clear labels
- indicate required fields
- validate close to the point of input
- explain errors in plain language

Never expose implementation details or backend error messages.

Refer to `code-standards.md` for application-wide error handling.

---

# Tables

Tables exist to improve scanning.

Maintain:

- consistent spacing
- aligned columns
- predictable row heights
- consistent interaction behavior

Specific table layouts belong in `ui-registry.md`.

---

# Feedback

Feedback should always answer:

- What happened?
- Why did it happen?
- What should the user do next?

Prefer:

- skeletons for loading content
- progress indicators for longer operations
- spinners only for short blocking actions

Loading should preserve layout stability whenever possible.

---

# Search & Maps

Search is LocalScout's primary interaction model.

Interfaces should:

- prioritize searching
- make filtering understandable
- explain recommendations
- preserve browsing context

Maps support search.

They should reinforce orientation without replacing browsing.

Specific search layouts and map interactions belong in `ui-registry.md`.

---

# Accessibility

Accessibility is mandatory.

Every interface must provide:

- keyboard navigation
- visible focus indicators — never remove focus rings
- semantic HTML
- accessible labels
- sufficient color contrast per `contrast-min` in `ui-tokens.md`
- minimum touch targets per `touch-target-min` in `ui-tokens.md`

Never communicate information through color alone.

When `prefers-reduced-motion` is active, resolve all motion to `duration-instant`.

---

# Iconography

Use the project's approved icon library defined in `ui-tokens.md`.

Icons should support meaning—not replace text.

If meaning could be ambiguous, include a label.

---

# Tailwind Rules

This project uses Tailwind CSS v4.

Always:

- use semantic utility classes
- reference tokens from `@theme`
- add reusable design values to `ui-tokens.md`
- use **Tailwind v4 CSS variable shorthand** for token refs — see `ui-registry.md` → CSS variable utilities

Never:

- use raw Tailwind color utilities
- hardcode design values already represented by tokens
- define design tokens in `tailwind.config.ts`
- use `utility-[var(--token)]` when `utility-(--token)` applies

---

# AI UI Workflow

When generating UI:

1. Read `ui-tokens.md`.
2. Read `ui-rules.md`.
3. Check `ui-registry.md`.
4. Reuse existing patterns whenever possible.
5. If a new reusable pattern is required:
   - implement it
   - document it in `ui-registry.md`
   - update `progress-tracker.md` if appropriate

Never leave reusable UI undocumented.

---

# Do Nots

Never:

- hardcode design values already represented by tokens
- duplicate reusable components
- introduce undocumented reusable patterns
- mix multiple visual languages
- overuse elevation or decoration
- display raw backend errors
- create page-specific styles when a reusable pattern exists

---

# Definition of Done

UI work is complete only when:

- it follows `ui-tokens.md`
- it follows this document
- it reuses existing registry patterns whenever possible
- new reusable patterns are documented in `ui-registry.md`
- no hardcoded design values remain
- responsive behavior has been verified
- accessibility requirements are satisfied
- visual consistency has been maintained
- `progress-tracker.md` has been updated when applicable
