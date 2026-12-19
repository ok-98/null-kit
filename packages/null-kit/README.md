# null-kit

CSS-only design system for Tailwind CSS v4. Brutalist / cyberpunk aesthetic: hard 3px borders, slab shadows, zero border radius, acid-green accents. No JavaScript components.

**Docs and live demos:** https://ok-98.github.io/null-kit/

## Install

The Tailwind plugin supports Node.js 20.x, 22.x, and 24 or later.

```bash
npm install null-kit
npm install -D tailwindcss
```

## Use with Tailwind v4

```css
@import "tailwindcss";
@plugin "null-kit";
```

Load only what you need:

```css
@plugin "null-kit" {
  exclude: "modal, avatar";
}
```

The plugin also registers semantic colors and slab shadows as Tailwind utilities, so `bg-primary`, `hover:bg-primary`, `border-rule` and `shadow-slab` work with every variant.

## Use without Tailwind

```css
@import "null-kit/css";
```

```html
<link rel="stylesheet" href="node_modules/null-kit/dist/null-kit.css">
```

## Fonts

Space Grotesk and JetBrains Mono, loaded from Google Fonts:

```css
@import "null-kit/fonts";
```

## Themes

Light and dark ship built in. Set `data-theme` on `<html>`, or on any element to theme one part of the page. Without it, the system preference applies.

```html
<html data-theme="dark">
```

Six more pairs are opt-in, each with a `-dark` variant: `neon`, `mono`, `ash`, `ice`, `phosphor`, `hazard`. So is `retro`, a single Windows 95/98 easter egg theme. List them in the plugin options, or link `dist/themes/<name>.css` next to the prebuilt CSS:

```css
@plugin "null-kit" {
  themes: light --default, dark --prefersdark, neon, neon-dark;
}
```

Define your own theme with the theme plugin:

```css
@plugin "null-kit/theme" {
  name: "mybrand";
  default: true;
  color-scheme: "light";
  --color-primary: #c6ff00;
}
```

## Example

```html
<div class="panel panel-slab">
  <div class="labelbar labelbar-primary">SYS.STATUS</div>
  <p>All nodes online.</p>
  <span class="badge badge-live">LIVE</span>
  <button class="btn btn-primary">EXECUTE</button>
</div>
```

## Components

Accordion, Alert, App Shell, Avatar, Badge, Breadcrumb, Button, Checkbox, Description List, Divider, Drawer, Dropdown, Empty State, FAB, Fieldset, File Input, Filter Chips, Form Field, Input, Keyboard Shortcuts, Loading, Menu, Meter, Modal, Page Header, Panel + Labelbar, Progress, Radio, Range, Rating, Select, Skeleton, Skip Link, Sortable Headers, Stat, Steps, Table, Table Toolbar, Tabs, Tag, Terminal Code Block, Timeline, Toggle. Utilities: colors, glitch, scanlines, hatched, glass, join, radius.

See every class with a live demo in the [docs](https://ok-98.github.io/null-kit/components/).

## Browser support

Modern browsers only: Chrome 125+, Firefox 146+, Safari 18.4+ for the full set (`@scope`, `@starting-style`, Popover API, CSS anchor positioning).

## AI coding assistants

[`null-kit-mcp`](https://www.npmjs.com/package/null-kit-mcp) gives Claude Code and other MCP clients the component catalog and design tokens.

## License

MIT
