# Colors

Plain-CSS color classes for the prebuilt `null-kit/css` stylesheet, which has no Tailwind. With the Tailwind plugin, use Tailwind's own utilities instead (`bg-primary`, `hover:bg-primary`, `bg-primary/50`); they read the same tokens.

Semantic names follow the theme. Pick them by role, not by hue:

- `primary`: main brand color, CTAs, active and hover highlights
- `secondary`: second brand color, destructive actions
- `accent`: links, info highlights
- `neutral`: inverted, high-contrast blocks
- `base-100` / `base-200` / `base-300`: page and surface backgrounds, from lowest to most raised; `base-content` is text on them
- `info` / `success` / `warning` / `error`: status
- `rule`: borders and rule lines (black in light, acid in dark)

Each fill has a `-content` partner: the text color that reads on it. See [Design Tokens](../design-tokens.md#using-tokens-in-tailwind-markup) for the token behind each name.

Raw accents (`acid`, `green`, `magenta`, `cyan`, `amber`, `blood`) and the `concrete-*` ramp never change, so they ignore the theme. Use semantic names in markup.

## Background

Pair a fill with its `-content` text color, as each swatch here does.

```html demo
<style>
  .swatches { display: flex; flex-wrap: wrap; gap: 8px; }
  .swatches > span { min-width: 150px; padding: 10px 12px; font: 12px var(--font-mono); }
</style>
<div class="swatches">
  <span class="bg-primary text-primary-content">bg-primary</span>
  <span class="bg-primary-content text-primary">bg-primary-content</span>
  <span class="bg-secondary text-secondary-content">bg-secondary</span>
  <span class="bg-secondary-content text-secondary">bg-secondary-content</span>
  <span class="bg-accent text-accent-content">bg-accent</span>
  <span class="bg-accent-content text-accent">bg-accent-content</span>
  <span class="bg-neutral text-neutral-content">bg-neutral</span>
  <span class="bg-neutral-content text-neutral">bg-neutral-content</span>
  <span class="bg-success text-success-content">bg-success</span>
  <span class="bg-success-content text-success">bg-success-content</span>
  <span class="bg-warning text-warning-content">bg-warning</span>
  <span class="bg-warning-content text-warning">bg-warning-content</span>
  <span class="bg-error text-error-content">bg-error</span>
  <span class="bg-error-content text-error">bg-error-content</span>
  <span class="bg-info text-info-content">bg-info</span>
  <span class="bg-info-content text-info">bg-info-content</span>
  <span class="bg-base-100 text-base-content">bg-base-100</span>
  <span class="bg-base-200 text-base-content">bg-base-200</span>
  <span class="bg-base-300 text-base-content">bg-base-300</span>
  <span class="bg-base-content text-base">bg-base-content</span>
</div>
```

Raw accents and the concrete ramp, for theme and component work. They stay the same color in every theme, so prefer the semantic names above in markup:

```html demo
<style>
  .swatches { display: flex; flex-wrap: wrap; gap: 8px; }
  .swatches > span { min-width: 150px; padding: 10px 12px; font: 12px var(--font-mono); }
</style>
<div class="swatches">
  <span class="bg-acid text-concrete-900">bg-acid</span>
  <span class="bg-green text-concrete-900">bg-green</span>
  <span class="bg-magenta text-concrete-900">bg-magenta</span>
  <span class="bg-cyan text-concrete-900">bg-cyan</span>
  <span class="bg-amber text-concrete-900">bg-amber</span>
  <span class="bg-blood text-concrete-900">bg-blood</span>
  <span class="bg-concrete-0 text-concrete-900">bg-concrete-0</span>
  <span class="bg-concrete-50 text-concrete-900">bg-concrete-50</span>
  <span class="bg-concrete-100 text-concrete-900">bg-concrete-100</span>
  <span class="bg-concrete-200 text-concrete-900">bg-concrete-200</span>
  <span class="bg-concrete-300 text-concrete-0">bg-concrete-300</span>
  <span class="bg-concrete-400 text-concrete-0">bg-concrete-400</span>
  <span class="bg-concrete-500 text-concrete-0">bg-concrete-500</span>
  <span class="bg-concrete-600 text-concrete-0">bg-concrete-600</span>
  <span class="bg-concrete-700 text-concrete-0">bg-concrete-700</span>
  <span class="bg-concrete-800 text-concrete-0">bg-concrete-800</span>
  <span class="bg-concrete-900 text-concrete-0">bg-concrete-900</span>
</div>
```

## Text

Shown on mid-grey `.bg-concrete-300` so light and dark colors both read.

```html demo
<div class="bg-concrete-300">
<style>
  .swatches { display: flex; flex-wrap: wrap; gap: 8px; padding: 8px; }
  .swatches > span { min-width: 150px; padding: 10px 12px; font: 12px var(--font-mono); }
</style>
<div class="swatches">
  <span class="text-primary">text-primary</span>
  <span class="text-primary-content">text-primary-content</span>
  <span class="text-secondary">text-secondary</span>
  <span class="text-secondary-content">text-secondary-content</span>
  <span class="text-accent">text-accent</span>
  <span class="text-accent-content">text-accent-content</span>
  <span class="text-neutral">text-neutral</span>
  <span class="text-neutral-content">text-neutral-content</span>
  <span class="text-success">text-success</span>
  <span class="text-success-content">text-success-content</span>
  <span class="text-warning">text-warning</span>
  <span class="text-warning-content">text-warning-content</span>
  <span class="text-error">text-error</span>
  <span class="text-error-content">text-error-content</span>
  <span class="text-info">text-info</span>
  <span class="text-info-content">text-info-content</span>
  <span class="text-base-100">text-base-100</span>
  <span class="text-base-200">text-base-200</span>
  <span class="text-base-300">text-base-300</span>
  <span class="text-base-content">text-base-content</span>
</div>
</div>
```

```html demo
<div class="bg-concrete-300">
<style>
  .swatches { display: flex; flex-wrap: wrap; gap: 8px; padding: 8px; }
  .swatches > span { min-width: 150px; padding: 10px 12px; font: 12px var(--font-mono); }
</style>
<div class="swatches">
  <span class="text-acid">text-acid</span>
  <span class="text-green">text-green</span>
  <span class="text-magenta">text-magenta</span>
  <span class="text-cyan">text-cyan</span>
  <span class="text-amber">text-amber</span>
  <span class="text-blood">text-blood</span>
  <span class="text-concrete-0">text-concrete-0</span>
  <span class="text-concrete-50">text-concrete-50</span>
  <span class="text-concrete-100">text-concrete-100</span>
  <span class="text-concrete-200">text-concrete-200</span>
  <span class="text-concrete-300">text-concrete-300</span>
  <span class="text-concrete-400">text-concrete-400</span>
  <span class="text-concrete-500">text-concrete-500</span>
  <span class="text-concrete-600">text-concrete-600</span>
  <span class="text-concrete-700">text-concrete-700</span>
  <span class="text-concrete-800">text-concrete-800</span>
  <span class="text-concrete-900">text-concrete-900</span>
</div>
</div>
```

## Border

Border classes set only the color. Give the element a width and style.

```html demo
<style>
  .swatches { display: flex; flex-wrap: wrap; gap: 8px; }
  .swatches > span { min-width: 150px; padding: 10px 12px; font: 12px var(--font-mono); border-width: 3px; border-style: solid; }
</style>
<div class="swatches">
  <span class="border-primary">border-primary</span>
  <span class="border-primary-content">border-primary-content</span>
  <span class="border-secondary">border-secondary</span>
  <span class="border-secondary-content">border-secondary-content</span>
  <span class="border-accent">border-accent</span>
  <span class="border-neutral">border-neutral</span>
  <span class="border-success">border-success</span>
  <span class="border-warning">border-warning</span>
  <span class="border-error">border-error</span>
  <span class="border-info">border-info</span>
  <span class="border-base-100">border-base-100</span>
  <span class="border-base-200">border-base-200</span>
  <span class="border-base-300">border-base-300</span>
  <span class="border-base-content">border-base-content</span>
  <span class="border-rule">border-rule</span>
  <span class="border-acid">border-acid</span>
  <span class="border-green">border-green</span>
  <span class="border-magenta">border-magenta</span>
  <span class="border-cyan">border-cyan</span>
  <span class="border-amber">border-amber</span>
  <span class="border-blood">border-blood</span>
  <span class="border-concrete-0">border-concrete-0</span>
  <span class="border-concrete-50">border-concrete-50</span>
  <span class="border-concrete-100">border-concrete-100</span>
  <span class="border-concrete-200">border-concrete-200</span>
  <span class="border-concrete-300">border-concrete-300</span>
  <span class="border-concrete-400">border-concrete-400</span>
  <span class="border-concrete-500">border-concrete-500</span>
  <span class="border-concrete-600">border-concrete-600</span>
  <span class="border-concrete-700">border-concrete-700</span>
  <span class="border-concrete-800">border-concrete-800</span>
  <span class="border-concrete-900">border-concrete-900</span>
</div>
```

## Ring

A 3px outline, so it doesn't change the element's size. Add `.ring-offset-1`, `-2` or `-4` to move it out.

```html demo
<style>
  .swatches { display: flex; flex-wrap: wrap; gap: 8px; gap: 16px; padding: 8px; }
  .swatches > span { min-width: 150px; padding: 10px 12px; font: 12px var(--font-mono); }
</style>
<div class="swatches">
  <span class="ring-primary">ring-primary</span>
  <span class="ring-secondary">ring-secondary</span>
  <span class="ring-success">ring-success</span>
  <span class="ring-warning">ring-warning</span>
  <span class="ring-error">ring-error</span>
  <span class="ring-info">ring-info</span>
  <span class="ring-rule">ring-rule</span>
  <span class="ring-acid">ring-acid</span>
  <span class="ring-green">ring-green</span>
  <span class="ring-magenta">ring-magenta</span>
  <span class="ring-cyan">ring-cyan</span>
  <span class="ring-amber">ring-amber</span>
  <span class="ring-blood">ring-blood</span>
</div>
```

```html demo
<style>
  .swatches { display: flex; flex-wrap: wrap; gap: 8px; gap: 24px; padding: 8px; }
  .swatches > span { min-width: 150px; padding: 10px 12px; font: 12px var(--font-mono); }
</style>
<div class="swatches">
  <span class="ring-primary ring-offset-1">ring-offset-1</span>
  <span class="ring-primary ring-offset-2">ring-offset-2</span>
  <span class="ring-primary ring-offset-4">ring-offset-4</span>
</div>
```

## SVG fill and stroke

```html demo
<svg class="fill-primary stroke-base-content" width="48" height="48" viewBox="0 0 48 48" aria-label="fill-primary"><rect x="4" y="4" width="40" height="40" stroke-width="3"/></svg>
<svg class="fill-secondary stroke-base-content" width="48" height="48" viewBox="0 0 48 48" aria-label="fill-secondary"><rect x="4" y="4" width="40" height="40" stroke-width="3"/></svg>
<svg class="fill-success stroke-base-content" width="48" height="48" viewBox="0 0 48 48" aria-label="fill-success"><rect x="4" y="4" width="40" height="40" stroke-width="3"/></svg>
<svg class="fill-warning stroke-base-content" width="48" height="48" viewBox="0 0 48 48" aria-label="fill-warning"><rect x="4" y="4" width="40" height="40" stroke-width="3"/></svg>
<svg class="fill-error stroke-base-content" width="48" height="48" viewBox="0 0 48 48" aria-label="fill-error"><rect x="4" y="4" width="40" height="40" stroke-width="3"/></svg>
<svg class="fill-info stroke-base-content" width="48" height="48" viewBox="0 0 48 48" aria-label="fill-info"><rect x="4" y="4" width="40" height="40" stroke-width="3"/></svg>
<svg class="fill-base-content stroke-base-content" width="48" height="48" viewBox="0 0 48 48" aria-label="fill-base-content"><rect x="4" y="4" width="40" height="40" stroke-width="3"/></svg>
<svg class="fill-acid stroke-base-content" width="48" height="48" viewBox="0 0 48 48" aria-label="fill-acid"><rect x="4" y="4" width="40" height="40" stroke-width="3"/></svg>
<svg class="fill-green stroke-base-content" width="48" height="48" viewBox="0 0 48 48" aria-label="fill-green"><rect x="4" y="4" width="40" height="40" stroke-width="3"/></svg>
<svg class="fill-magenta stroke-base-content" width="48" height="48" viewBox="0 0 48 48" aria-label="fill-magenta"><rect x="4" y="4" width="40" height="40" stroke-width="3"/></svg>
<svg class="fill-cyan stroke-base-content" width="48" height="48" viewBox="0 0 48 48" aria-label="fill-cyan"><rect x="4" y="4" width="40" height="40" stroke-width="3"/></svg>
<svg class="fill-amber stroke-base-content" width="48" height="48" viewBox="0 0 48 48" aria-label="fill-amber"><rect x="4" y="4" width="40" height="40" stroke-width="3"/></svg>
<svg class="fill-blood stroke-base-content" width="48" height="48" viewBox="0 0 48 48" aria-label="fill-blood"><rect x="4" y="4" width="40" height="40" stroke-width="3"/></svg>
<svg class="fill-current stroke-base-content" width="48" height="48" viewBox="0 0 48 48" aria-label="fill-current"><rect x="4" y="4" width="40" height="40" stroke-width="3"/></svg>
<svg class="fill-none stroke-base-content" width="48" height="48" viewBox="0 0 48 48" aria-label="fill-none"><rect x="4" y="4" width="40" height="40" stroke-width="3"/></svg>
```

```html demo
<svg class="stroke-primary fill-none" width="48" height="48" viewBox="0 0 48 48" aria-label="stroke-primary"><path d="M6 42 L24 6 L42 42 Z" stroke-width="4"/></svg>
<svg class="stroke-secondary fill-none" width="48" height="48" viewBox="0 0 48 48" aria-label="stroke-secondary"><path d="M6 42 L24 6 L42 42 Z" stroke-width="4"/></svg>
<svg class="stroke-success fill-none" width="48" height="48" viewBox="0 0 48 48" aria-label="stroke-success"><path d="M6 42 L24 6 L42 42 Z" stroke-width="4"/></svg>
<svg class="stroke-warning fill-none" width="48" height="48" viewBox="0 0 48 48" aria-label="stroke-warning"><path d="M6 42 L24 6 L42 42 Z" stroke-width="4"/></svg>
<svg class="stroke-error fill-none" width="48" height="48" viewBox="0 0 48 48" aria-label="stroke-error"><path d="M6 42 L24 6 L42 42 Z" stroke-width="4"/></svg>
<svg class="stroke-info fill-none" width="48" height="48" viewBox="0 0 48 48" aria-label="stroke-info"><path d="M6 42 L24 6 L42 42 Z" stroke-width="4"/></svg>
<svg class="stroke-base-content fill-none" width="48" height="48" viewBox="0 0 48 48" aria-label="stroke-base-content"><path d="M6 42 L24 6 L42 42 Z" stroke-width="4"/></svg>
<svg class="stroke-acid fill-none" width="48" height="48" viewBox="0 0 48 48" aria-label="stroke-acid"><path d="M6 42 L24 6 L42 42 Z" stroke-width="4"/></svg>
<svg class="stroke-green fill-none" width="48" height="48" viewBox="0 0 48 48" aria-label="stroke-green"><path d="M6 42 L24 6 L42 42 Z" stroke-width="4"/></svg>
<svg class="stroke-magenta fill-none" width="48" height="48" viewBox="0 0 48 48" aria-label="stroke-magenta"><path d="M6 42 L24 6 L42 42 Z" stroke-width="4"/></svg>
<svg class="stroke-cyan fill-none" width="48" height="48" viewBox="0 0 48 48" aria-label="stroke-cyan"><path d="M6 42 L24 6 L42 42 Z" stroke-width="4"/></svg>
<svg class="stroke-amber fill-none" width="48" height="48" viewBox="0 0 48 48" aria-label="stroke-amber"><path d="M6 42 L24 6 L42 42 Z" stroke-width="4"/></svg>
<svg class="stroke-blood fill-none" width="48" height="48" viewBox="0 0 48 48" aria-label="stroke-blood"><path d="M6 42 L24 6 L42 42 Z" stroke-width="4"/></svg>
<svg class="stroke-current fill-none" width="48" height="48" viewBox="0 0 48 48" aria-label="stroke-current"><path d="M6 42 L24 6 L42 42 Z" stroke-width="4"/></svg>
<svg class="stroke-none fill-none" width="48" height="48" viewBox="0 0 48 48" aria-label="stroke-none"><path d="M6 42 L24 6 L42 42 Z" stroke-width="4"/></svg>
```

`fill-current` and `stroke-current` use the text color; `fill-none` and `stroke-none` remove the paint.
