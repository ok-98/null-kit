# Getting Started

## Install

```bash
pnpm add void-ui
```

void-ui requires **Tailwind CSS v4** as a peer dependency:

```bash
pnpm add -D tailwindcss
```

## Setup

In your main CSS file:

```css
@import "tailwindcss";
@plugin "void-ui";
```

That's it. All components and utilities are available.

## Excluding components

To load only what you need:

```css
@import "tailwindcss";
@plugin "void-ui" {
  exclude: "modal, avatar";
}
```

## CSS-only import

If you're not using Tailwind, you can import the compiled stylesheet directly:

```css
@import "void-ui/css";
```

Or in HTML:

```html
<link rel="stylesheet" href="node_modules/void-ui/dist/void-ui.css">
```

## Theme switching

void-ui ships light and dark themes. Toggle via the `data-theme` attribute on `<html>`:

```html
<!-- Light (default) -->
<html>

<!-- Dark -->
<html data-theme="dark">
```

System preference is automatically respected when no `data-theme` is set.

## Custom theme

Use the theme plugin to define custom themes:

```css
@plugin "void-ui/theme" {
  name: "mybrand";
  default: true;
  color-scheme: "light";
  --color-primary: #c6ff00;
  --color-accent: #ff00a8;
}
```

## Browser support

| Feature | Chrome | Firefox | Safari |
|---|---|---|---|
| `color-mix()` | 111 | 113 | 16.2 |
| `@property` | 85 | 128 | 16.4 |
| `backdrop-filter` | 76 | 103 | 9 |
| `clip-path` | 55 | 54 | 9.1 |

No IE. No polyfills. Modern browsers only.
