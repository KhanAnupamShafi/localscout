---
name: Cartographic Discovery
colors:
  surface: '#FFFFFF'
  surface-dim: '#d2dcd6'
  surface-bright: '#f2fcf5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#ecf6ef'
  surface-container: '#e6f0ea'
  surface-container-high: '#e1ebe4'
  surface-container-highest: '#dbe5de'
  on-surface: '#151d1a'
  on-surface-variant: '#3f4945'
  inverse-surface: '#29322e'
  inverse-on-surface: '#e9f3ec'
  outline: '#6f7975'
  outline-variant: '#bec9c4'
  surface-tint: '#186a57'
  primary: '#005645'
  on-primary: '#ffffff'
  primary-container: '#1f6f5c'
  on-primary-container: '#a3efd7'
  inverse-primary: '#8ad5be'
  secondary: '#875200'
  on-secondary: '#ffffff'
  secondary-container: '#fead48'
  on-secondary-container: '#6f4300'
  tertiary: '#2e4e69'
  on-tertiary: '#ffffff'
  tertiary-container: '#476682'
  on-tertiary-container: '#c8e3ff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#a5f2d9'
  primary-fixed-dim: '#8ad5be'
  on-primary-fixed: '#002019'
  on-primary-fixed-variant: '#005141'
  secondary-fixed: '#ffddba'
  secondary-fixed-dim: '#ffb866'
  on-secondary-fixed: '#2b1700'
  on-secondary-fixed-variant: '#673d00'
  tertiary-fixed: '#cde5ff'
  tertiary-fixed-dim: '#aacaea'
  on-tertiary-fixed: '#001d32'
  on-tertiary-fixed-variant: '#2a4a64'
  background: '#f2fcf5'
  on-background: '#151d1a'
  surface-variant: '#dbe5de'
  paper: '#EEF0EA'
  ink-muted: '#5B655E'
  border: '#D8DBD2'
  admin-surface: '#F4F5F1'
typography:
  display:
    fontFamily: Space Grotesk
    fontSize: 49px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 39px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 31px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 31px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-sm:
    fontFamily: Space Grotesk
    fontSize: 25px
    fontWeight: '500'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Public Sans
    fontSize: 20px
    fontWeight: '400'
    lineHeight: '1.5'
  body-base:
    fontFamily: Public Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  body-sm:
    fontFamily: Public Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.4'
  utility-mono:
    fontFamily: IBM Plex Mono
    fontSize: 14px
    fontWeight: '450'
    lineHeight: '1.2'
    letterSpacing: 0.02em
  caption:
    fontFamily: Public Sans
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: 0.04em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  gutter-mobile: 16px
  margin-mobile: 16px
  desktop-max-width: 1200px
---

## Brand & Style

The design system is built upon the visual language of **wayfinding, cartography, and travel documentation**. It positions the product as a precise, utilitarian tool for navigation rather than a decorative marketplace. The aesthetic is "Technical-Humanist"—combining the rigors of a government signage system with the tactile, lived-in feel of a physical boarding pass or field map.

The style leans into **Modern Minimalism with Tactile accents**. It utilizes a "paper and ink" philosophy where high-quality typography and structured grids provide the foundation, while specific signature elements (like perforated edges) provide the character. The emotional response should be one of competence, reliability, and "explainable discovery."

**Design Principles:**
- **Literal over Decorative:** Use elements that evoke maps and signage (mono fonts for coordinates, clear directional cues).
- **Instructional Clarity:** The UI should feel like a guide, using a specific color-coding system to separate "what it is," "where it is," and "why it matches."
- **Restrained Physicality:** Texture is used sparingly through the "Match Stub" metaphor to ground digital data in physical reality.

## Colors

The palette is inspired by natural stone, sage, and architectural materials, moving away from the generic "warm cream" of contemporary AI tools.

- **Primary (Trail):** Used for verified matches, primary actions, and "Open Now" status. It signifies a successful connection.
- **Secondary (Waymark):** Reserved for ratings and stars. Used sparingly to highlight quality without overwhelming the visual hierarchy.
- **Tertiary (Mapline):** Strictly for geospatial data—distance, coordinates, and location-based UI.
- **Neutral (Ink/Paper):** The foundation. `#EEF0EA` (Paper) provides a cool, architectural background that reduces eye strain compared to pure white, while `#1B2420` (Ink) provides high-contrast legibility with a slight green tint to maintain harmony.

**Semantic Rule:** Never combine `Trail` and `Mapline` on the same element. One explains "why," the other explains "where."

## Typography

The typographic system uses three distinct families to categorize information:
1. **Space Grotesk (Display):** Its geometric, slightly technical edge is used for headlines to establish a modern, forward-thinking tone.
2. **Public Sans (Body):** Chosen for its heritage in federal wayfinding systems. It provides maximum legibility and a "standard-issue" authority for all descriptive content.
3. **IBM Plex Mono (Utility):** Used for "hard data"—distances, coordinates, pricing, and timestamps. It mimics the look of technical readouts and travel tickets.

The scale follows a 1.25 ratio (Major Third) to ensure clear hierarchy across information-dense layouts.

## Layout & Spacing

This design system employs an **8px spacing grid** to ensure mathematical consistency across all components.

**Grid Strategy:**
- **Mobile:** Single column layout with 16px side margins. Content cards are usually full-bleed or have minimal 8px margins to maximize screen real estate.
- **Desktop:** A 12-column fluid grid that caps at 1200px. Gutters are fixed at 24px to provide breathable air between search results.

**Density Tiers:**
- **Consumer:** Low density. Uses `xl` spacing between major sections and `lg` between cards to emphasize discovery.
- **Dashboard:** Medium density. Uses `md` spacing to allow for comparative analysis of data.
- **Admin:** High density. Primarily `sm` spacing and condensed tables for operational efficiency.

## Elevation & Depth

The system is **flat by default**, emphasizing the "paper" metaphor. Hierarchy is established through tonal layering rather than shadows.

- **Level 0 (Base):** The `paper` background (#EEF0EA).
- **Level 1 (Surfaces):** Cards and containers use `surface` (#FFFFFF) with a 1px `border` (#D8DBD2) to define their bounds.
- **Level 2 (Active/Signature):** A single, soft, low-opacity shadow (e.g., `0px 4px 12px rgba(27, 36, 32, 0.08)`) is reserved exclusively for the **Match Stub**. This makes the "explanation" feel physically attached yet distinct from the main card.

No other elements should use shadows. Depth is otherwise achieved by stacking white surfaces on the neutral paper background.

## Shapes

The shape language is strictly controlled to maintain a "technical document" feel.

- **Data/Utility Elements (4px):** Used for badges, tags, and buttons. These sharper corners suggest precision and efficiency.
- **Cards/Containers (12px):** Used for main business cards and content wrappers. The softer radius makes the primary content feel approachable and separate from the utility UI.
- **Icons:** Should follow a linear, 2px stroke weight to match the border treatments of the components.

## Components

### The Match Stub (Signature Component)
The defining element of the design system. It appears at the bottom of a business card, separated by a horizontal dashed line (perforation). 
- **Header:** "MATCHED ON" in `caption` mono.
- **Content:** List of reasons prefixed with a `Trail` colored checkmark.
- **Animation:** On initial load, the stub may perform a subtle 2px "tear-off" vertical shift.

### Buttons
- **Primary:** Filled with `Trail` (#1F6F5C), white text, 4px radius.
- **Secondary:** Transparent with a 1px `Border` (#D8DBD2), `Ink` text.
- **Map Action:** Filled with `Mapline` (#4C6B87) for geo-specific triggers.

### Input Fields
- Flat `surface` background with a 1px bottom-border in `Ink`. On focus, the border transitions to `Trail`.
- Labels use `Public Sans` Bold, 12px.

### Chips & Badges
- Small, 4px radius. 
- Use `IBM Plex Mono` for text.
- Backgrounds are always low-saturation versions of the semantic colors or simple borders to avoid competing with primary buttons.

### Checkboxes & Radios
- Square 4px radius (checkbox) or Circle (radio).
- Use `Trail` for the active state. Never use `Waymark` or `Mapline` for selection states to maintain the "Matched" mental model.