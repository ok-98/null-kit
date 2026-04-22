# Design Tokens

## Accent colors

Fixed across all themes. Never change with light/dark mode.

| Variable | Value | Role |
|---|---|---|
| `--acid` | `#c6ff00` | Primary CTA, focus ring, live/success |
| `--magenta` | `#ff00a8` | Danger, destructive actions |
| `--cyan` | `#00f0ff` | Info, links, terminal glow |
| `--amber` | `#ffb800` | Warning, caution |
| `--blood` | `#ff2a00` | Critical error |

## Concrete neutral ramp

11-step neutral scale from near-white to black.

| Variable | Value |
|---|---|
| `--concrete-0` | `#f2f2ee` |
| `--concrete-50` | `#e4e4de` |
| `--concrete-100` | `#c9c9c1` |
| `--concrete-200` | `#a8a89f` |
| `--concrete-300` | `#76766c` |
| `--concrete-400` | `#4a4a42` |
| `--concrete-500` | `#2a2a26` |
| `--concrete-600` | `#1a1a18` |
| `--concrete-700` | `#0e0e0d` |
| `--concrete-800` | `#060605` |
| `--concrete-900` | `#000000` |

## Semantic tokens

| Token | Light | Dark |
|---|---|---|
| `--color-base-100` | `#f2f2ee` | `#060605` |
| `--color-base-content` | `#000000` | `#f2f2ee` |
| `--color-primary` | `--acid` | `--acid` |
| `--color-error` | `--blood` | `--blood` |
| `--rule-color` | `#000000` | `#c6ff00` |

## Shadow system

Slab shadows only — no blur, hard pixel offsets.

| Token | Value (light) | Value (dark) |
|---|---|---|
| `--shadow-slab-sm` | `4px 4px 0 0 #000` | `4px 4px 0 0 #c6ff00` |
| `--shadow-slab` | `8px 8px 0 0 #000` | `8px 8px 0 0 #c6ff00` |
| `--shadow-slab-lg` | `14px 14px 0 0 #000` | `14px 14px 0 0 #c6ff00` |
| `--shadow-slab-acid` | `8px 8px 0 0 #c6ff00` | same |
| `--shadow-slab-mag` | `8px 8px 0 0 #ff00a8` | same |

## Zero-radius policy

All radii are `0px`. Enforced globally:

```css
* { border-radius: 0 !important; }
```

Never override this.

## Typography

| Variable | Font | Role |
|---|---|---|
| `--font-display` | Space Grotesk | Headings, display text |
| `--font-sans` | Space Grotesk | Body text |
| `--font-mono` | JetBrains Mono | Code, labels, data |
