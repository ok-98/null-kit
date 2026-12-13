# Design Tokens

## Using tokens in Tailwind markup

Like daisyUI, markup uses **semantic color names only**. The plugin registers them in the Tailwind theme, so they are real utilities that work with every color utility (`bg-`, `text-`, `border-`, `border-b-`, `ring-`, `fill-`, …), with variants (`hover:`, `md:`, `dark:`) and with opacity modifiers (`/50`):

```html
<a class="bg-base-100 text-base-content border-[3px] border-rule shadow-slab hover:bg-primary hover:text-primary-content">
```

| Name | Token | Use for |
|---|---|---|
| `primary` / `primary-content` | `--color-primary(-content)` | Main brand color, CTAs, active and hover highlights |
| `secondary` / `secondary-content` | `--color-secondary(-content)` | Second brand color, destructive actions |
| `accent` / `accent-content` | `--color-accent(-content)` | Third accent: links, info highlights |
| `neutral` / `neutral-content` | `--color-neutral(-content)` | Inverted, high-contrast blocks |
| `base-100` / `base-200` / `base-300` | `--color-base-*` | Page and surface backgrounds, from lowest to most raised |
| `base-content` | `--color-base-content` | Text on base surfaces |
| `info` / `success` / `warning` / `error` (+ `-content`) | `--color-*` | Status colors |
| `rule` | `--rule-color` | Borders and rule lines (black in light, acid in dark) |
| `shadow-slab-sm` / `shadow-slab` / `shadow-slab-lg` | `--shadow-slab*` | Theme-aware slab shadows |

Write `bg-primary`, never `bg-acid`, `bg-(--acid)` or `bg-[var(--color-primary)]`. Raw palette names (`acid`, `magenta`, `concrete-*`) hard-code one color and ignore the theme. Arbitrary values bypass the theme in the same way. The raw palette below is for themes and component CSS; in plain CSS (inside `@utility` or component styles), use the semantic vars: `var(--color-primary)`, `var(--rule-color)`.

## Accent colors

Raw palette, fixed across all themes. Themes map the semantic names above onto these; don't use them directly in markup.

| Variable | Value | Role |
|---|---|---|
| `--acid` | `#c6ff00` | Primary CTA, focus ring, live/success |
| `--green` | `#00ff88` | Success |
| `--magenta` | `#ff00a8` | Danger, destructive actions |
| `--cyan` | `#00f0ff` | Info, links, terminal glow |
| `--amber` | `#ffb800` | Warning, caution |
| `--blood` | `#ff2a00` | Critical error |

## Concrete neutral ramp

11-step neutral scale from near-white to black.

| Variable | Value |
|---|---|
| `--concrete-0` | `#f2f2ee` |
| `--concrete-50` | `#e4e4de` |
| `--concrete-100` | `#c9c9c1` |
| `--concrete-200` | `#a8a89f` |
| `--concrete-300` | `#76766c` |
| `--concrete-400` | `#4a4a42` |
| `--concrete-500` | `#2a2a26` |
| `--concrete-600` | `#1a1a18` |
| `--concrete-700` | `#0e0e0d` |
| `--concrete-800` | `#060605` |
| `--concrete-900` | `#000000` |

## Semantic tokens

| Token | Light | Dark |
|---|---|---|
| `--color-base-100` | `#f2f2ee` | `#060605` |
| `--color-base-200` | `#e4e4de` | `#1a1a18` |
| `--color-base-300` | `#c9c9c1` | `#2a2a26` |
| `--color-base-content` | `#000000` | `#f2f2ee` |
| `--color-primary` / `-content` | `--acid` / `#000` | same |
| `--color-secondary` / `-content` | `--magenta` / `#000` | same |
| `--color-accent` / `-content` | `--cyan` / `#000` | same |
| `--color-neutral` / `-content` | `#000` / `#f2f2ee` | `#f2f2ee` / `#000` |
| `--color-info` / `success` / `warning` / `error` | `--cyan` / `--green` / `--amber` / `--blood` | same |
| `--rule-color` | `#000000` | `#c6ff00` |

## Shadow system

Slab shadows only — no blur, hard pixel offsets.

| Token | Value (light) | Value (dark) |
|---|---|---|
| `--shadow-slab-sm` | `4px 4px 0 0 #000` | `4px 4px 0 0 #c6ff00` |
| `--shadow-slab` | `8px 8px 0 0 #000` | `8px 8px 0 0 #c6ff00` |
| `--shadow-slab-lg` | `14px 14px 0 0 #000` | `14px 14px 0 0 #c6ff00` |
| `--shadow-slab-acid` | `8px 8px 0 0 #c6ff00` | same |
| `--shadow-slab-mag` | `8px 8px 0 0 #ff00a8` | same |
| `--shadow-slab-cyan` | `8px 8px 0 0 #00f0ff` | same |

## Border widths

Width says what a line separates. With no radius or soft shadow, line weight carries the hierarchy, and each step is about 1.5× the last so the levels stay distinct.

| Width | Separates | Use for |
|---|---|---|
| `2px` | Detail | Badges, tags, focus outlines, inner dividers |
| `3px` | Object | Components: buttons, inputs, panels |
| `5px` | Region | Page sections and headers, in your own layout |

## Corner radius

Null Kit's radius tokens are `0px`. Add `data-null-kit-square` to opt into
forcing square corners throughout a region.

## Keyboard focus

`--focus-ring` sets the keyboard focus outline for interactive components.
It is black in the light theme and acid in the dark theme. For a custom theme,
choose a color that contrasts with the surface surrounding its controls.

## Typography

| Variable | Font | Role |
|---|---|---|
| `--font-display` | Space Grotesk | Headings, display text |
| `--font-sans` | Space Grotesk | Body text |
| `--font-mono` | JetBrains Mono | Code, labels, data |
