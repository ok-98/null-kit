# Themes

null-kit has fourteen themes in seven pairs, plus a `retro` easter egg. Each pair has a light and a dark theme with the same colors. `light` and `dark` are built in; the other pairs are opt-in, so your CSS only carries the themes you use.

| Theme | Primary | Secondary | Accent | Dark: borders + slab shadows | |
|---|---|---|---|---|---|
| `light` / `dark` | acid | magenta | cyan | acid | built in |
| `neon` / `neon-dark` | magenta | cyan | acid | magenta | opt-in |
| `mono` / `mono-dark` | ink (black / off-white) | graphite / gray | acid | off-white | opt-in |
| `ash` / `ash-dark` | steel | rust | muted acid | gray, near-black slabs | opt-in |
| `ice` / `ice-dark` | cyan | acid | magenta | cyan | opt-in |
| `phosphor` / `phosphor-dark` | green | acid | cyan | green | opt-in |
| `hazard` / `hazard-dark` | amber | ink (black / off-white) | blood | amber | opt-in |
| `retro` (no dark) | navy | teal | purple | Win95 3D bevels | opt-in |

Light themes use the concrete canvas with black borders and slab shadows; dark themes use the near-black canvas.

`ash` is the exception: a calmer `mono` for long reading and dense screens. It uses charcoal instead of black for text and for the dark canvas, faded steel and rust as primary and secondary, gray borders, small slabs that stay close to the canvas color, and no scanlines. Corners stay square and borders stay 3px.

`retro` is an easter egg that breaks the house rules on purpose. It reskins the components as Windows 95/98: silver 3D bevels, navy title bars with a × button on `.labelbar` and `.modal-title`, sunken white fields, round radios, a block progress bar, property-sheet tabs, yellow tooltips and classic scrollbars. It is a single theme with no dark variant (Windows 95 had none): in the docs, the light/dark toggle does nothing while Retro is picked.

The status colors (`info`, `success`, `warning`, `error`) are the same in every theme except `ash`, which mixes them with gray, and `retro`. Outside `retro`, `.badge-live` and `.avatar-online` always stay acid because acid means "live" there. Some primaries share a status color: `ice` with info (cyan), `phosphor` with success (green), `hazard` with warning (amber). Keep that in mind when a page mixes primary buttons with status alerts.

All fifteen side by side. Each card pins its own theme, so it looks the same whatever you pick in the theme menu at the top of the page:

```html demo
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px">
  <section data-theme="light" class="panel" style="display:grid;gap:12px;padding:16px">
    <span class="cap">light</span>
    <div style="display:flex;flex-wrap:wrap;gap:8px"><button class="btn btn-primary btn-sm">Primary</button><button class="btn btn-secondary btn-sm">Secondary</button></div>
    <input class="input" placeholder="Input" aria-label="light input">
    <progress class="progress" value="60" max="100" aria-label="light progress"></progress>
  </section>
  <section data-theme="dark" class="panel" style="display:grid;gap:12px;padding:16px">
    <span class="cap">dark</span>
    <div style="display:flex;flex-wrap:wrap;gap:8px"><button class="btn btn-primary btn-sm">Primary</button><button class="btn btn-secondary btn-sm">Secondary</button></div>
    <input class="input" placeholder="Input" aria-label="dark input">
    <progress class="progress" value="60" max="100" aria-label="dark progress"></progress>
  </section>
  <section data-theme="neon" class="panel" style="display:grid;gap:12px;padding:16px">
    <span class="cap">neon</span>
    <div style="display:flex;flex-wrap:wrap;gap:8px"><button class="btn btn-primary btn-sm">Primary</button><button class="btn btn-secondary btn-sm">Secondary</button></div>
    <input class="input" placeholder="Input" aria-label="neon input">
    <progress class="progress" value="60" max="100" aria-label="neon progress"></progress>
  </section>
  <section data-theme="neon-dark" class="panel" style="display:grid;gap:12px;padding:16px">
    <span class="cap">neon-dark</span>
    <div style="display:flex;flex-wrap:wrap;gap:8px"><button class="btn btn-primary btn-sm">Primary</button><button class="btn btn-secondary btn-sm">Secondary</button></div>
    <input class="input" placeholder="Input" aria-label="neon dark input">
    <progress class="progress" value="60" max="100" aria-label="neon dark progress"></progress>
  </section>
  <section data-theme="mono" class="panel" style="display:grid;gap:12px;padding:16px">
    <span class="cap">mono</span>
    <div style="display:flex;flex-wrap:wrap;gap:8px"><button class="btn btn-primary btn-sm">Primary</button><button class="btn btn-secondary btn-sm">Secondary</button></div>
    <input class="input" placeholder="Input" aria-label="mono input">
    <progress class="progress" value="60" max="100" aria-label="mono progress"></progress>
  </section>
  <section data-theme="mono-dark" class="panel" style="display:grid;gap:12px;padding:16px">
    <span class="cap">mono-dark</span>
    <div style="display:flex;flex-wrap:wrap;gap:8px"><button class="btn btn-primary btn-sm">Primary</button><button class="btn btn-secondary btn-sm">Secondary</button></div>
    <input class="input" placeholder="Input" aria-label="mono dark input">
    <progress class="progress" value="60" max="100" aria-label="mono dark progress"></progress>
  </section>
  <section data-theme="ash" class="panel" style="display:grid;gap:12px;padding:16px">
    <span class="cap">ash</span>
    <div style="display:flex;flex-wrap:wrap;gap:8px"><button class="btn btn-primary btn-sm">Primary</button><button class="btn btn-secondary btn-sm">Secondary</button></div>
    <input class="input" placeholder="Input" aria-label="ash input">
    <progress class="progress" value="60" max="100" aria-label="ash progress"></progress>
  </section>
  <section data-theme="ash-dark" class="panel" style="display:grid;gap:12px;padding:16px">
    <span class="cap">ash-dark</span>
    <div style="display:flex;flex-wrap:wrap;gap:8px"><button class="btn btn-primary btn-sm">Primary</button><button class="btn btn-secondary btn-sm">Secondary</button></div>
    <input class="input" placeholder="Input" aria-label="ash dark input">
    <progress class="progress" value="60" max="100" aria-label="ash dark progress"></progress>
  </section>
  <section data-theme="ice" class="panel" style="display:grid;gap:12px;padding:16px">
    <span class="cap">ice</span>
    <div style="display:flex;flex-wrap:wrap;gap:8px"><button class="btn btn-primary btn-sm">Primary</button><button class="btn btn-secondary btn-sm">Secondary</button></div>
    <input class="input" placeholder="Input" aria-label="ice input">
    <progress class="progress" value="60" max="100" aria-label="ice progress"></progress>
  </section>
  <section data-theme="ice-dark" class="panel" style="display:grid;gap:12px;padding:16px">
    <span class="cap">ice-dark</span>
    <div style="display:flex;flex-wrap:wrap;gap:8px"><button class="btn btn-primary btn-sm">Primary</button><button class="btn btn-secondary btn-sm">Secondary</button></div>
    <input class="input" placeholder="Input" aria-label="ice dark input">
    <progress class="progress" value="60" max="100" aria-label="ice dark progress"></progress>
  </section>
  <section data-theme="phosphor" class="panel" style="display:grid;gap:12px;padding:16px">
    <span class="cap">phosphor</span>
    <div style="display:flex;flex-wrap:wrap;gap:8px"><button class="btn btn-primary btn-sm">Primary</button><button class="btn btn-secondary btn-sm">Secondary</button></div>
    <input class="input" placeholder="Input" aria-label="phosphor input">
    <progress class="progress" value="60" max="100" aria-label="phosphor progress"></progress>
  </section>
  <section data-theme="phosphor-dark" class="panel" style="display:grid;gap:12px;padding:16px">
    <span class="cap">phosphor-dark</span>
    <div style="display:flex;flex-wrap:wrap;gap:8px"><button class="btn btn-primary btn-sm">Primary</button><button class="btn btn-secondary btn-sm">Secondary</button></div>
    <input class="input" placeholder="Input" aria-label="phosphor dark input">
    <progress class="progress" value="60" max="100" aria-label="phosphor dark progress"></progress>
  </section>
  <section data-theme="hazard" class="panel" style="display:grid;gap:12px;padding:16px">
    <span class="cap">hazard</span>
    <div style="display:flex;flex-wrap:wrap;gap:8px"><button class="btn btn-primary btn-sm">Primary</button><button class="btn btn-secondary btn-sm">Secondary</button></div>
    <input class="input" placeholder="Input" aria-label="hazard input">
    <progress class="progress" value="60" max="100" aria-label="hazard progress"></progress>
  </section>
  <section data-theme="hazard-dark" class="panel" style="display:grid;gap:12px;padding:16px">
    <span class="cap">hazard-dark</span>
    <div style="display:flex;flex-wrap:wrap;gap:8px"><button class="btn btn-primary btn-sm">Primary</button><button class="btn btn-secondary btn-sm">Secondary</button></div>
    <input class="input" placeholder="Input" aria-label="hazard dark input">
    <progress class="progress" value="60" max="100" aria-label="hazard dark progress"></progress>
  </section>
  <section data-theme="retro" class="panel panel-slab" style="display:grid;gap:12px;padding:16px">
    <span class="cap">retro</span>
    <div style="display:flex;flex-wrap:wrap;gap:8px"><button class="btn btn-primary btn-sm">Primary</button><button class="btn btn-secondary btn-sm">Secondary</button></div>
    <input class="input" placeholder="Input" aria-label="retro input">
    <progress class="progress" value="60" max="100" aria-label="retro progress"></progress>
  </section>
</div>
```

## Adding opt-in themes

### Tailwind plugin

The plugin's `themes` option lists the themes to include. Without it you get `light --default, dark --prefersdark`. To add a pair, list it together with the built-ins you still want:

```css
@import "tailwindcss";
@plugin "null-kit" {
  themes: light --default, dark --prefersdark, neon, neon-dark;
}
```

Only listed themes are included, so `themes: neon, neon-dark` alone drops `light` and `dark`.

### Prebuilt CSS

Each theme is also a separate file in `dist/themes/`. Link the ones you use after the main stylesheet:

```html
<link rel="stylesheet" href="node_modules/null-kit/dist/null-kit.css">
<link rel="stylesheet" href="node_modules/null-kit/dist/themes/neon.css">
<link rel="stylesheet" href="node_modules/null-kit/dist/themes/neon-dark.css">
```

With a bundler, import them as `null-kit/themes/neon`.

## Switching themes

Set `data-theme` on `<html>`. No JavaScript is needed to apply a theme; a theme switcher only has to change the attribute.

```html
<html data-theme="neon">
```

With no `data-theme`, the page uses the default theme, or the dark theme when the system prefers dark. Out of the box that is `light` and `dark`.

## Choosing the default theme

In the plugin's `themes` option, `--default` marks the theme used when the page has no `data-theme`, and `--prefersdark` marks the one used instead when the system prefers dark. This works like daisyUI's `themes` option:

```css
@plugin "null-kit" {
  themes: neon --default, neon-dark --prefersdark;
}
```

The prebuilt `dist/null-kit.css` always defaults to `light` and `dark`. To use another theme without Tailwind, link its file and set `data-theme` on `<html>`.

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
  <section data-theme="light">Always light, even in dark mode</section>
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
- Buttons and FABs take their shadow from `--shadow-slab-sm`, and `--shadow-slab` on hover. If you change `--rule-color`, set the `--shadow-slab*` tokens too so the slabs match the borders.
- Light table headers show `--color-primary` text on black. If your primary is dark, set `--tbl-head-fg` (and `--tbl-head-bg` if you like) to keep them readable.

See [Design Tokens](/design-tokens) for every token a theme can set.
