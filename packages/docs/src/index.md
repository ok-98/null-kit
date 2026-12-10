---
layout: home
title: null-kit
titleTemplate: CSS-only brutalist design system
---

## Install

```bash
pnpm add null-kit
```

### Tailwind v4

```css
@import "tailwindcss";
@plugin "null-kit";
```

### Standalone CSS

No Tailwind? Import the compiled stylesheet:

```css
@import "null-kit/css";
```

Then write plain HTML:

```html
<button class="btn btn-primary">EXECUTE</button>
```

## Next

- [Getting started](/getting-started) covers fonts, themes, and excluding components.
- [Design tokens](/design-tokens) lists the accents, concrete ramp, and slab shadows.
- [Components](/components/) lists and documents every class and variant.
