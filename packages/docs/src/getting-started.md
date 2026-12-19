# Getting Started

## Install

The Tailwind plugin supports Node.js 20.x, 22.x, and 24 or later.

```bash
pnpm add null-kit
```

null-kit requires **Tailwind CSS v4** as a peer dependency:

```bash
pnpm add -D tailwindcss
```

## Setup

In your main CSS file:

```css
@import "tailwindcss";
@plugin "null-kit";
```

That's it. All components and utilities are available.

## Fonts

For Space Grotesk and JetBrains Mono, add this optional import at the top of
your stylesheet. It works with the Tailwind plugin and the standalone CSS.

```css
@import "null-kit/fonts";
```

The font stylesheet loads from Google Fonts. You can also load the fonts
yourself and use the same typography tokens.

For a complete form, see the [notification settings example](./components/select.md).
For navigation links and interactive panels, see [Tabs](./components/tabs.md).

## Excluding components

To load only what you need:

```css
@import "tailwindcss";
@plugin "null-kit" {
  exclude: "modal, avatar";
}
```

## CSS-only import

If you're not using Tailwind, you can import the compiled stylesheet directly:

```css
@import "null-kit/css";
```

Or in HTML:

```html
<link rel="stylesheet" href="node_modules/null-kit/dist/null-kit.css">
```

## Theme switching

null-kit has `light` and `dark` built in. Pick one with the `data-theme` attribute on `<html>`:

```html
<!-- Light (default; dark when the system prefers dark) -->
<html>

<html data-theme="dark">
```

Six more pairs are opt-in: `neon`, `mono`, `ash`, `ice`, `phosphor` and `hazard`, each with a `-dark` variant. So is `retro`, a single Windows 95/98 easter egg theme. See [Themes](/themes) for what they look like, how to add them, how to change the default theme, theme scoping and custom themes.

## Square corners

Null Kit components use square corners by default. To force square corners
on all elements and their pseudo-elements in a region, add
`data-null-kit-square` to its container. Put it on `<html>` for the whole page.

## Browser support

Re-entering a dark theme inside a light section of a dark page requires CSS
container style queries for `dark:` utilities on its descendants.

| Feature | Chrome | Firefox | Safari |
|---|---|---|---|
| `color-mix()` | 111 | 113 | 16.2 |
| `@property` | 85 | 128 | 16.4 |
| `backdrop-filter` | 76 | 103 | 9 |
| `clip-path` | 55 | 54 | 9.1 |

No IE. No polyfills. Modern browsers only.
