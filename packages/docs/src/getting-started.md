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

null-kit ships light and dark themes. Toggle via the `data-theme` attribute on `<html>`:

```html
<!-- Light (default) -->
<html>

<!-- Dark -->
<html data-theme="dark">
```

System preference is automatically respected when no `data-theme` is set.

`data-theme` also works on any element, to pin one part of the page to a theme. The element gets that theme's background and text color, and components inside it follow the nested theme:

```html
<html data-theme="dark">
  …
  <section data-theme="light">Always light, even in dark mode</section>
</html>
```

Tailwind's `dark:` utilities also follow the nearest theme boundary.

## Square corners

Null Kit components use square corners by default. To force square corners
on all elements and their pseudo-elements in a region, add
`data-null-kit-square` to its container. Put it on `<html>` for the whole page.

## Custom theme

Use the theme plugin to define custom themes:

```css
@plugin "null-kit/theme" {
  name: "mybrand";
  default: true;
  color-scheme: "light";
  --color-primary: #c6ff00;
  --color-secondary: #ff00a8;
}
```

`default: true` applies your custom tokens when the page has no `data-theme`. Set `color-scheme` to make the default light or dark regardless of the user's system preference. An explicit `data-theme` can still select another theme.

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
