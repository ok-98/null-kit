# Theme Generator

Pick colors, watch real components restyle, copy the result. Content colors (text on primary, on error, …) are chosen for contrast automatically. `base-200` and `base-300` are mixed from the canvas and ink colors. Slab shadows and borders follow the rule color.

<ThemeGenerator />

## Use it

Paste the `@plugin` block into your Tailwind CSS file, after `@plugin "null-kit"`:

```css
@import "tailwindcss";
@plugin "null-kit";
@plugin "null-kit/theme" { /* generated block */ }
```

Then switch with `<html data-theme="mybrand">`. Without Tailwind, copy the plain CSS output instead. See [Themes](/themes) for scoping, defaults and the built-in sets.
