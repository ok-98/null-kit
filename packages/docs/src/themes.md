# Themes

null-kit ships four themes in two pairs. Each pair has a light and a dark theme with the same colors.

| Theme | Canvas | Primary | Secondary | Accent | Borders + slab shadows |
|---|---|---|---|---|---|
| `light` | concrete | acid | magenta | cyan | black |
| `dark` | near-black | acid | magenta | cyan | acid |
| `neon` | concrete | magenta | cyan | acid | black |
| `neon-dark` | near-black | magenta | cyan | acid | magenta |

The status colors (`info`, `success`, `warning`, `error`) are the same in every theme. So are `.badge-live` and `.avatar-online`, which stay acid because acid means "live" there.

All four side by side. Each card pins its own theme, so it looks the same whatever you pick in the theme menu at the top of the page:

```html demo
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px">
  <section data-theme="light" class="panel" style="display:grid;gap:12px;padding:16px">
    <span class="cap">light</span>
    <div style="display:flex;flex-wrap:wrap;gap:8px"><button class="btn btn-primary btn-sm">Primary</button><button class="btn btn-secondary btn-sm">Secondary</button></div>
    <input class="input" placeholder="Input" aria-label="Light input">
    <progress class="progress" value="60" max="100" aria-label="Light progress"></progress>
  </section>
  <section data-theme="dark" class="panel" style="display:grid;gap:12px;padding:16px">
    <span class="cap">dark</span>
    <div style="display:flex;flex-wrap:wrap;gap:8px"><button class="btn btn-primary btn-sm">Primary</button><button class="btn btn-secondary btn-sm">Secondary</button></div>
    <input class="input" placeholder="Input" aria-label="Dark input">
    <progress class="progress" value="60" max="100" aria-label="Dark progress"></progress>
  </section>
  <section data-theme="neon" class="panel" style="display:grid;gap:12px;padding:16px">
    <span class="cap">neon</span>
    <div style="display:flex;flex-wrap:wrap;gap:8px"><button class="btn btn-primary btn-sm">Primary</button><button class="btn btn-secondary btn-sm">Secondary</button></div>
    <input class="input" placeholder="Input" aria-label="Neon input">
    <progress class="progress" value="60" max="100" aria-label="Neon progress"></progress>
  </section>
  <section data-theme="neon-dark" class="panel" style="display:grid;gap:12px;padding:16px">
    <span class="cap">neon-dark</span>
    <div style="display:flex;flex-wrap:wrap;gap:8px"><button class="btn btn-primary btn-sm">Primary</button><button class="btn btn-secondary btn-sm">Secondary</button></div>
    <input class="input" placeholder="Input" aria-label="Neon dark input">
    <progress class="progress" value="60" max="100" aria-label="Neon dark progress"></progress>
  </section>
</div>
```

## Switching themes

Set `data-theme` on `<html>`. No JavaScript is needed to apply a theme; a theme switcher only has to change the attribute.

```html
<html data-theme="neon">
```

With no `data-theme`, the page uses the default theme, or the dark theme when the system prefers dark. Out of the box that is `light` and `dark`.

## Choosing the default theme

With the Tailwind plugin, the `themes` option lists which themes are included. `--default` marks the theme used when the page has no `data-theme`; `--prefersdark` marks the one used instead when the system prefers dark. This works like daisyUI's `themes` option:

```css
@import "tailwindcss";
@plugin "null-kit" {
  themes: neon --default, neon-dark --prefersdark;
}
```

Themes left out of the list are not included. To keep the others available through `data-theme`, list them too:

```css
@plugin "null-kit" {
  themes: neon --default, neon-dark --prefersdark, light, dark;
}
```

Without the option the list is `light --default, dark --prefersdark, neon, neon-dark`.

The prebuilt `dist/null-kit.css` always uses that default list. To default to another theme without Tailwind, set `data-theme` on `<html>`.

## Dark themes

A theme counts as dark when its name ends in `dark`: `dark`, `neon-dark`, or your own `mybrand-dark`. Dark themes get:

- the components' dark styling: inputs, tables, panels, labelbars, progress, alerts, and the hatched, glitch and noise utilities;
- Tailwind's `dark:` variant.

A dark theme with another name still gets its colors, but components keep their light styling.

## Scoping a theme

`data-theme` works on any element, to pin one part of the page to a theme. The element gets that theme's background and text color, and components inside it follow it:

```html
<html data-theme="dark">
  …
  <section data-theme="neon">Always neon, whatever the page theme</section>
</html>
```

Tailwind's `dark:` utilities also follow the nearest theme boundary.

## Custom themes

The `null-kit/theme` plugin adds a theme of your own. It sets only the tokens you list; everything else comes from the theme below it.

```css
@plugin "null-kit/theme" {
  name: "mybrand";
  default: true;
  color-scheme: "light";
  --color-primary: #c6ff00;
  --color-secondary: #ff00a8;
}
```

- `name`: the `data-theme` value. End it in `dark` for a dark theme.
- `default: true`: use it when the page has no `data-theme`.
- `color-scheme`: `light` or `dark`. With `default: true`, it also fixes the default to light or dark whatever the system preference.

See [Design Tokens](/design-tokens) for every token a theme can set.
