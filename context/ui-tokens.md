# UI Tokens

This document defines **what tokens exist** in LocalScout's design system.

For brand philosophy, visual identity, and design principles, see `DESIGN.md`.

This document does **not** define:

- when or why to use a token (`ui-rules.md`)
- how to compose reusable components (`ui-registry.md`)

If a token is not listed here, it does not exist yet. Add it here and to `globals.css` before using it in code.

---

# Document Boundaries

| Document         | Responsibility                                     |
| ---------------- | -------------------------------------------------- |
| `DESIGN.md`      | Brand philosophy, visual identity, principles      |
| `ui-tokens.md`   | Token names, architecture, and `globals.css` map   |
| `ui-rules.md`    | When to use tokens, layout, interaction, a11y      |
| `ui-registry.md` | Reusable component implementations and exact classes |

Token **values** live in `globals.css` only. Other documents reference token names.

---

# Token Source

LocalScout uses **Tailwind CSS v4**.

All values are declared in:

```
apps/web/app/globals.css
```

using the `@theme` directive.

```tsx
// Correct — @theme utilities (preferred for namespaced tokens)
className="bg-paper text-on-surface border-border p-lg text-body-base-size"

// Correct — parenthetical when token is outside a Tailwind namespace
className="max-w-(--desktop-max-width) leading-(--text-body-base-leading)"

// Never — hardcoded hex
className="bg-[#EEF0EA]"

// Never — raw Tailwind palette
className="bg-green-600"

// Never — v3-style var() arbitrary when a theme utility exists
className="mt-[var(--spacing-sm)]"
```

Never define design tokens in `tailwind.config.ts`.

---

# AI Decision Flow

```
Surface → Color → Typography → Spacing → Radius → Motion
```

| Step        | Question                          | Token section              |
| ----------- | --------------------------------- | -------------------------- |
| 1. Surface  | What layer is this element on?    | Tonal Surfaces             |
| 2. Color    | What semantic role applies?       | Semantic Color Architecture|
| 3. Typography | What information role is this?  | Role-Based Typography      |
| 4. Spacing  | What grid increment is needed?  | Spacing                    |
| 5. Radius   | Utility or container shape?       | Radius                     |
| 6. Motion   | What duration and easing apply?   | Motion                     |

Application rules — density, accessibility, color pairing — are in `ui-rules.md`.

---

# Semantic Color Architecture

Three layers:

1. **Brand semantics** — `primary`, `secondary`, `tertiary` token families
2. **Tonal surfaces** — `paper`, `surface`, `surface-container-*`
3. **On-colors** — foreground tokens paired with each surface or role

Token names follow **role + variant**, never hue names (`green`, `blue`, `gray`).

## Design Concept → Token Family

Design language names are aliases. Code uses the token family on the right.

| Design concept | Token family |
| -------------- | ------------ |
| Trail          | `primary`    |
| Waymark        | `secondary`  |
| Mapline        | `tertiary`   |
| Ink            | `on-surface` |
| Paper          | `paper`      |

## Primary (`primary`)

| Token                        | Purpose                        |
| ---------------------------- | ------------------------------ |
| `primary`                    | Base role color                |
| `on-primary`                 | Foreground on `primary`        |
| `primary-container`          | Container surface              |
| `on-primary-container`       | Foreground on container        |
| `inverse-primary`            | Inverse context accent         |
| `primary-fixed`              | Fixed brightness surface       |
| `primary-fixed-dim`          | Dim fixed surface              |
| `on-primary-fixed`           | Foreground on fixed surface    |
| `on-primary-fixed-variant`   | Variant foreground on fixed    |
| `surface-tint`               | Surface tint overlay           |

## Secondary (`secondary`)

| Token                          | Purpose                      |
| ------------------------------ | ---------------------------- |
| `secondary`                    | Base role color              |
| `on-secondary`                 | Foreground on `secondary`    |
| `secondary-container`          | Container surface            |
| `on-secondary-container`       | Foreground on container      |
| `secondary-fixed`              | Fixed brightness surface     |
| `secondary-fixed-dim`          | Dim fixed surface            |
| `on-secondary-fixed`           | Foreground on fixed surface  |
| `on-secondary-fixed-variant`   | Variant foreground on fixed  |

## Tertiary (`tertiary`)

| Token                         | Purpose                       |
| ----------------------------- | ----------------------------- |
| `tertiary`                    | Base role color               |
| `on-tertiary`                 | Foreground on `tertiary`      |
| `tertiary-container`          | Container surface             |
| `on-tertiary-container`       | Foreground on container       |
| `tertiary-fixed`              | Fixed brightness surface      |
| `tertiary-fixed-dim`          | Dim fixed surface             |
| `on-tertiary-fixed`           | Foreground on fixed surface   |
| `on-tertiary-fixed-variant`   | Variant foreground on fixed   |

## Error

| Token                | Purpose                    |
| -------------------- | -------------------------- |
| `error`              | Base error color           |
| `on-error`           | Foreground on `error`      |
| `error-container`    | Error container surface    |
| `on-error-container` | Foreground on container    |

## Ink & Paper

| Token           | Purpose                    |
| --------------- | -------------------------- |
| `paper`         | Application base (level 0) |
| `background`    | Alternate app background |
| `on-background` | Text on `background`     |
| `ink-muted`     | De-emphasized text         |
| `border`        | Structural borders         |
| `admin-surface` | Admin context base surface |

---

# Tonal Surfaces

| Token                       | Purpose                  |
| --------------------------- | ------------------------ |
| `surface`                   | Standard elevated surface|
| `surface-dim`               | Recessed surface         |
| `surface-bright`            | Bright elevated surface  |
| `surface-variant`           | Subtle differentiation   |
| `surface-container-lowest`  | Nested container         |
| `surface-container-low`     | Nested container         |
| `surface-container`         | Nested container         |
| `surface-container-high`    | Nested container         |
| `surface-container-highest` | Nested container         |
| `on-surface`                | Primary text on surface  |
| `on-surface-variant`        | Secondary text on surface|
| `inverse-surface`           | Inverse surface          |
| `inverse-on-surface`        | Text on inverse surface  |
| `outline`                   | Default outline          |
| `outline-variant`           | Subtle outline           |

---

# Role-Based Typography

Type scale ratio: **1.25 (Major Third)**.

## Font Families

| Token     | Family        | Purpose              |
| --------- | ------------- | -------------------- |
| `display` | Space Grotesk | Headlines            |
| `body`    | Public Sans   | Body copy            |
| `mono`    | IBM Plex Mono | Coordinates, metrics |

## Typography Roles

Each role is a preset: family, size, weight, line-height, letter-spacing.

| Role                 | Purpose                              |
| -------------------- | ------------------------------------ |
| `display`            | Hero / page title                    |
| `headline-lg`        | Large section heading                |
| `headline-lg-mobile` | Large heading (mobile)               |
| `headline-md`        | Medium section heading               |
| `headline-sm`        | Small section heading                |
| `body-lg`            | Prominent body text                  |
| `body-base`          | Default body text                    |
| `body-sm`            | Compact body text                    |
| `utility-mono`       | Distances, coordinates, timestamps   |
| `caption`            | Labels, metadata                     |

## Font Weights

| Token      | Value |
| ---------- | ----- |
| `regular`  | 400   |
| `medium`   | 500   |
| `semibold` | 600   |
| `bold`     | 700   |

---

# Spacing

Base grid: **8px**.

| Token               | Purpose              |
| ------------------- | -------------------- |
| `spacing-base`      | Grid unit            |
| `spacing-xs`        | Tight inset          |
| `spacing-sm`        | Compact gap          |
| `spacing-md`        | Standard gap         |
| `spacing-lg`        | Section gap          |
| `spacing-xl`        | Major section gap    |
| `gutter-mobile`     | Mobile column gutter |
| `margin-mobile`     | Mobile page margin   |
| `desktop-max-width` | Desktop content cap  |

---

# Radius

| Token            | Category  | Purpose                    |
| ---------------- | --------- | -------------------------- |
| `radius-sm`      | Utility   | Badges, tags, chips        |
| `radius-default` | Utility   | Buttons, inputs            |
| `radius-md`      | Utility   | Compact controls           |
| `radius-lg`      | Container | Medium containers          |
| `radius-xl`      | Container | Cards, content wrappers    |
| `radius-full`    | —         | Pills, avatars             |

---

# Elevation

| Token               | Purpose                          |
| ------------------- | -------------------------------- |
| `shadow-match-stub` | Match Stub signature lift only   |

Depth is otherwise achieved through tonal surfaces and `border`. Usage rules are in `ui-rules.md`.

---

# Motion

## Duration

| Token              | Purpose              |
| ------------------ | -------------------- |
| `duration-instant` | No animation         |
| `duration-fast`    | Micro-interactions   |
| `duration-normal`  | Standard transitions |
| `duration-slow`    | Signature animations |

## Easing

| Token          | Purpose              |
| -------------- | -------------------- |
| `ease-default` | Default transition   |
| `ease-enter`   | Enter animations     |
| `ease-exit`    | Exit animations      |

---

# Focus

| Token               | Purpose           |
| ------------------- | ----------------- |
| `focus-ring-width`  | Focus ring width  |
| `focus-ring-color`  | Focus ring color  |
| `focus-ring-offset` | Focus ring offset |

Standard utility composition:

```
ring-2 ring-primary ring-offset-2
```

---

# Layering

| Token         | Purpose              |
| ------------- | -------------------- |
| `z-dropdown`  | Dropdown menus       |
| `z-sticky`    | Sticky navigation    |
| `z-sidebar`   | Sidebar panels       |
| `z-modal`     | Modal dialogs        |
| `z-toast`     | Toasts, notifications|

---

# Iconography

Library: **Lucide React**

| Token     | Purpose          |
| --------- | ---------------- |
| `icon-sm` | Inline, chips    |
| `icon-md` | Navigation       |
| `icon-lg` | Section headers  |

Stroke weight token: **2px**

---

# Accessibility Tokens

| Token              | Purpose                    |
| ------------------ | -------------------------- |
| `touch-target-min` | Minimum interactive size   |
| `contrast-min`     | Minimum contrast ratio     |

Behavioral accessibility rules are in `ui-rules.md`.

---

# Breakpoints

| Token | Purpose        |
| ----- | -------------- |
| `sm`  | Small screens  |
| `md`  | Medium screens |
| `lg`  | Large screens  |
| `xl`  | Extra large    |
| `2xl` | Wide desktop   |

---

# globals.css Reference

Canonical source for all token values. Keep in sync with the token tables above.

```css
@import "tailwindcss";

@theme {
  /* Font families */
  --font-display: "Space Grotesk", sans-serif;
  --font-body: "Public Sans", sans-serif;
  --font-mono: "IBM Plex Mono", monospace;

  /* Ink & Paper */
  --color-paper: #eef0ea;
  --color-background: #f2fcf5;
  --color-on-background: #151d1a;
  --color-ink-muted: #5b655e;
  --color-border: #d8dbd2;
  --color-admin-surface: #f4f5f1;

  /* Tonal surfaces */
  --color-surface: #ffffff;
  --color-surface-dim: #d2dcd6;
  --color-surface-bright: #f2fcf5;
  --color-surface-variant: #dbe5de;
  --color-surface-container-lowest: #ffffff;
  --color-surface-container-low: #ecf6ef;
  --color-surface-container: #e6f0ea;
  --color-surface-container-high: #e1ebe4;
  --color-surface-container-highest: #dbe5de;
  --color-on-surface: #151d1a;
  --color-on-surface-variant: #3f4945;
  --color-inverse-surface: #29322e;
  --color-inverse-on-surface: #e9f3ec;
  --color-outline: #6f7975;
  --color-outline-variant: #bec9c4;
  --color-surface-tint: #186a57;

  /* Primary */
  --color-primary: #005645;
  --color-on-primary: #ffffff;
  --color-primary-container: #1f6f5c;
  --color-on-primary-container: #a3efd7;
  --color-inverse-primary: #8ad5be;
  --color-primary-fixed: #a5f2d9;
  --color-primary-fixed-dim: #8ad5be;
  --color-on-primary-fixed: #002019;
  --color-on-primary-fixed-variant: #005141;

  /* Secondary */
  --color-secondary: #875200;
  --color-on-secondary: #ffffff;
  --color-secondary-container: #fead48;
  --color-on-secondary-container: #6f4300;
  --color-secondary-fixed: #ffddba;
  --color-secondary-fixed-dim: #ffb866;
  --color-on-secondary-fixed: #2b1700;
  --color-on-secondary-fixed-variant: #673d00;

  /* Tertiary */
  --color-tertiary: #2e4e69;
  --color-on-tertiary: #ffffff;
  --color-tertiary-container: #476682;
  --color-on-tertiary-container: #c8e3ff;
  --color-tertiary-fixed: #cde5ff;
  --color-tertiary-fixed-dim: #aacaea;
  --color-on-tertiary-fixed: #001d32;
  --color-on-tertiary-fixed-variant: #2a4a64;

  /* Error */
  --color-error: #ba1a1a;
  --color-on-error: #ffffff;
  --color-error-container: #ffdad6;
  --color-on-error-container: #93000a;

  /* Typography roles */
  --text-display-size: 49px;
  --text-display-weight: 700;
  --text-display-leading: 1.2;
  --text-display-tracking: -0.02em;
  --text-headline-lg-size: 39px;
  --text-headline-lg-weight: 600;
  --text-headline-lg-leading: 1.2;
  --text-headline-lg-mobile-size: 31px;
  --text-headline-lg-mobile-weight: 600;
  --text-headline-lg-mobile-leading: 1.2;
  --text-headline-md-size: 31px;
  --text-headline-md-weight: 600;
  --text-headline-md-leading: 1.2;
  --text-headline-sm-size: 25px;
  --text-headline-sm-weight: 500;
  --text-headline-sm-leading: 1.3;
  --text-body-lg-size: 20px;
  --text-body-lg-weight: 400;
  --text-body-lg-leading: 1.5;
  --text-body-base-size: 16px;
  --text-body-base-weight: 400;
  --text-body-base-leading: 1.5;
  --text-body-sm-size: 14px;
  --text-body-sm-weight: 400;
  --text-body-sm-leading: 1.4;
  --text-utility-mono-size: 14px;
  --text-utility-mono-weight: 450;
  --text-utility-mono-leading: 1.2;
  --text-utility-mono-tracking: 0.02em;
  --text-caption-size: 12px;
  --text-caption-weight: 500;
  --text-caption-leading: 1.2;
  --text-caption-tracking: 0.04em;

  /* Radius */
  --radius-sm: 2px;
  --radius-default: 4px;
  --radius-md: 6px;
  --radius-lg: 8px;
  --radius-xl: 12px;
  --radius-full: 9999px;

  /* Spacing */
  --spacing-base: 8px;
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
  --spacing-xl: 32px;
  --gutter-mobile: 16px;
  --margin-mobile: 16px;

  /* Motion */
  --duration-instant: 0ms;
  --duration-fast: 120ms;
  --duration-normal: 180ms;
  --duration-slow: 250ms;
  --ease-default: ease-out;
  --ease-enter: ease-out;
  --ease-exit: ease-in;

  /* Elevation */
  --shadow-match-stub: 0 4px 12px rgba(27, 36, 32, 0.08);

  /* Focus */
  --focus-ring-width: 2px;
  --focus-ring-offset: 2px;

  /* Layering */
  --z-dropdown: 10;
  --z-sticky: 20;
  --z-sidebar: 30;
  --z-modal: 40;
  --z-toast: 50;

  /* Iconography */
  --icon-sm: 16px;
  --icon-md: 20px;
  --icon-lg: 24px;
  --icon-stroke: 2px;

  /* Accessibility */
  --touch-target-min: 44px;
  --contrast-min: 4.5;

  /* Layout */
  --desktop-max-width: 1200px;

  /* Breakpoints */
  --breakpoint-sm: 640px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 1024px;
  --breakpoint-xl: 1280px;
  --breakpoint-2xl: 1536px;
}
```

---

# Invariants

Never:

- hardcode values that exist as tokens in `globals.css`
- use hue-based token names (`blue`, `green`, `gray`)
- use raw Tailwind color utilities (`bg-green-600`, `text-blue-500`)
- define duplicate tokens under different names
- add tokens without updating both this document and `globals.css`

Every reusable visual value must be registered here before use in code.
