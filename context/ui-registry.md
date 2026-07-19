# UI Registry

Living document. Updated after every component is built. Read this before building any new component — match existing patterns exactly before inventing new ones.

---

## How to Use

Before building any component:

1. Check if a similar component already exists here
2. If yes — match its exact classes
3. If no — build it following ui-rules.md and ui-tokens.md, then add it here

After building any component — update this file with the component name, file path, and exact classes used.

---

## Components

_Empty. shadcn/ui components will be added under `components/ui/` via the CLI._

---

## Foundation Patterns

Patterns established during Phase 1 scaffold (not full components yet).

### shadcn/ui token adapter

**File:** `apps/web/app/globals.css`

shadcn expects CSS variables (`--background`, `--foreground`, `--primary`, `--card`, etc.). LocalScout maps them onto semantic tokens — no duplicate hex values.

| shadcn variable | LocalScout token |
| --------------- | ---------------- |
| `--background` | `--color-background` |
| `--foreground` | `--color-on-background` |
| `--card` | `--color-surface` |
| `--card-foreground` | `--color-on-surface` |
| `--popover` | `--color-surface-container-lowest` |
| `--popover-foreground` | `--color-on-surface` |
| `--primary` | `--color-primary` |
| `--primary-foreground` | `--color-on-primary` |
| `--secondary` | `--color-secondary` |
| `--secondary-foreground` | `--color-on-secondary` |
| `--muted` | `--color-surface-container` |
| `--muted-foreground` | `--color-on-surface-variant` |
| `--accent` | `--color-primary-container` |
| `--accent-foreground` | `--color-on-primary-container` |
| `--destructive` | `--color-error` |
| `--destructive-foreground` | `--color-on-error` |
| `--border` | `--color-border` |
| `--input` | `--color-outline-variant` |
| `--ring` | `--color-primary` |
| `--radius` | `--radius-default` |

Tailwind v4 `@theme inline` block exposes shadcn utility names (`bg-card`, `text-muted-foreground`, etc.) that resolve through the adapter.

**CLI config:** `apps/web/components.json` (Tailwind v4 — empty `tailwind.config`, CSS at `app/globals.css`).

### Tailwind v4 class syntax (three tiers)

| Tier | Example | When |
| ---- | ------- | ---- |
| ❌ v3 arbitrary | `mt-[var(--spacing-sm)]` | Never — Biome `suggestCanonicalClasses` flags this |
| ✅ @theme utility | `mt-sm`, `text-body-base-size`, `bg-primary` | Token is in `@theme` with a matching namespace (`--spacing-*`, `--text-*`, `--color-*`, etc.) |
| ✅ Parenthetical | `max-w-(--desktop-max-width)`, `leading-(--text-body-base-leading)` | Token exists in `@theme` but is outside a Tailwind namespace |

| Use case | ❌ Avoid | ✅ Prefer |
| -------- | -------- | --------- |
| Spacing (`--spacing-*`) | `mt-[var(--spacing-sm)]` | `mt-sm` |
| Font size (`--text-*-size`) | `text-[length:var(--text-body-base-size)]` | `text-body-base-size` |
| Layout (no namespace) | `max-w-[var(--desktop-max-width)]` | `max-w-(--desktop-max-width)` |
| Leading / tracking (under `--text-*`, not `--leading-*` / `--tracking-*`) | `leading-[var(...)]` | `leading-(--text-body-base-leading)` |

- Literal one-offs (not theme vars) still use brackets: `w-[137px]`.

**Reference:** `apps/web/app/page.tsx` (placeholder page).

### App providers

**File:** `apps/web/components/providers.tsx`

Client boundary wrapping the app. Currently exports `Providers` with `@tanstack/react-query` `QueryClientProvider` only.

```tsx
"use client";

import { Providers } from "@/components/providers";

// Root layout wraps children:
<Providers>{children}</Providers>
```

Default query options: `staleTime: 60_000`, `refetchOnWindowFocus: false`.

### Utility helper

**File:** `apps/web/lib/utils.ts`

```tsx
import { cn } from "@/lib/utils";
```

Combines `clsx` + `tailwind-merge` for shadcn class composition.
