# nullui

CSS-only design system. Tailwind v4 plugin. No JS components, no framework lock-in.
Inspired by DaisyUI v5. Brutalist/cyberpunk aesthetic (design tokens TBD by owner).

## Commands

```bash
bun run build          # full production build → dist/
bun run build:watch    # rebuild on file changes
bun run typecheck      # TypeScript check
```

## Source Structure

```
src/
├── base/         Reset, @property declarations, root color bridge
├── themes/       Color token definitions per theme (OKLCH only)
├── components/   One CSS file per component
└── utilities/    Composable helper classes (glass, join, radius)

dist/             GENERATED — gitignored, do not edit directly
```

**What belongs where:**
- `base/` — foundational styles that apply globally, never component-specific
- `themes/` — only CSS custom property declarations (no selectors other than `:root[data-theme]`)
- `components/` — scoped to class selectors, always inside `@layer nullui.components`
- `utilities/` — composable modifiers, always inside `@layer nullui.utilities`

## CSS Conventions

### Variable naming

| Category | Format | Example |
|---|---|---|
| Color tokens | `--color-{semantic}` | `--color-primary` |
| Color content | `--color-{semantic}-content` | `--color-primary-content` |
| Design tokens | `--{token}` | `--radius-box`, `--border`, `--depth` |
| Component vars | `--{component}-{prop}` | `--btn-bg`, `--input-color` |

### Layer order

```css
@layer nullui.base, nullui.themes, nullui.components, nullui.utilities;
```

These sit inside Tailwind's own layers. Tailwind utilities always win over nullui component styles.

### Component pattern

Every component must follow this structure:

```css
@layer nullui.components {
  .{name} {
    /* 1. Define --{name}-* vars with theme token defaults */
    --btn-bg: var(--color-neutral);
    --btn-fg: var(--color-neutral-content);

    /* 2. Apply vars to properties */
    background-color: var(--btn-bg);
    color: var(--btn-fg);
  }

  /* 3. Variants override only the vars they need */
  .{name}-primary {
    --btn-bg: var(--color-primary);
    --btn-fg: var(--color-primary-content);
  }

  /* 4. Hover via color-mix — never raw color values */
  .{name}:hover {
    --btn-bg: color-mix(in oklch, var(--btn-bg), black 7%);
  }
}
```

**Rules:**
- No `!important` anywhere
- No element selectors (`.btn {}` yes, `button {}` no)
- No raw color values — always reference `--color-*` tokens
- Component `--{name}-*` vars defined only within the component ruleset, never on `:root`

## Theme Conventions

- OKLCH format exclusively: `oklch(L% C H)`
- Selector: `:root[data-theme="{name}"]`
- Light theme additionally uses bare `:root` as default
- Every theme must set `color-scheme: light | dark`
- Theme switching: `<html data-theme="dark">` — no JS needed
- System preference fallback lives in `src/base/rootcolor.css`, not in theme files

### Required tokens per theme

```
--color-base-{100|200|300}    --color-base-content
--color-primary               --color-primary-content
--color-secondary             --color-secondary-content
--color-accent                --color-accent-content
--color-neutral               --color-neutral-content
--color-info                  --color-info-content
--color-success               --color-success-content
--color-warning               --color-warning-content
--color-error                 --color-error-content
--radius-box    --radius-field    --radius-selector
--size-selector --size-field
--border        --depth           --noise
```

## Build System

`build.js` is the single source of truth for output generation.

**Pipeline:**
1. Read all `.css` files from each `src/` subdir (alphabetical order within each group)
2. Process in parallel:
   - `base + themes + components + utilities` → postcss-import + autoprefixer → `dist/nullui.css`
   - same + cssnano → `dist/nullui.min.css`
   - `themes` only → `dist/themes.css`
3. `Bun.write()` outputs, print size report

`dist/` is gitignored. Never commit built files.

## Plugin API

### Main plugin (`index.js`)

```css
@import "tailwindcss";
@plugin "nullui";

/* Exclude specific components: */
@plugin "nullui" {
  exclude: "modal, avatar";
}
```

The plugin loads CSS via `readFileSync` at import time — synchronous, no dynamic imports.
nullui colors live in CSS vars only — not in Tailwind `theme()` config (intentional).

### Theme plugin (`theme.js`)

Define custom themes inline without editing source files:

```css
@plugin "nullui/theme" {
  name: "mybrand";
  default: true;
  color-scheme: "light";
  --color-primary: oklch(60% 0.3 140);
  --color-primary-content: oklch(95% 0.01 140);
}
```

Generates `:root[data-theme="mybrand"] { ... }`. If `default: true`, also sets `:root`.

## Adding a New Component — Checklist

1. Create `src/components/{name}.css`
2. Wrap all rules in `@layer nullui.components { ... }`
3. Define all `--{name}-*` vars at the top with `var(--color-*)` defaults
4. Add color variants (primary, secondary, accent, info, success, warning, error)
5. Add size variants (xs, sm, md, lg, xl) using `calc()` on `--size-field` or `--size-selector`
6. Add states: `:hover`, `:focus-visible`, `:active`, `:disabled`
7. Run `bun run build` — verify output in `dist/nullui.css`
8. Add to the component inventory table below

## Component Inventory

| Component | File | Status |
|---|---|---|
| button | `src/components/button.css` | stable |
| badge | `src/components/badge.css` | stable |
| input | `src/components/input.css` | stable |
| card | `src/components/card.css` | stable |
| alert | `src/components/alert.css` | stable |
| avatar | `src/components/avatar.css` | stable |
| modal | `src/components/modal.css` | stable |

## Browser Requirements

No polyfills. No IE. Minimum browser versions:

| Feature | Chrome | Firefox | Safari |
|---|---|---|---|
| OKLCH colors | 111 | 113 | 15.4 |
| `color-mix()` | 111 | 113 | 16.2 |
| `@property` | 85 | 128 | 16.4 |
| `@starting-style` (modal) | 117 | 129 | 17.5 |
| `backdrop-filter` (glass) | 76 | 103 | 9 |
