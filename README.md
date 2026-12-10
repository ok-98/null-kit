# null-kit · NULL//CORE

CSS-only Tailwind v4 plugin. Brutalist / cyberpunk aesthetic.  
No JS components. No border radius. No rounded corners. Maximum signal.

**Docs and live demos:** https://ok-98.github.io/null-kit/

## Install

```bash
pnpm install
```

## Commands

```bash
# From monorepo root:
pnpm build                              # build all packages
pnpm --filter null-kit run build          # CSS library only → packages/null-kit/dist/
pnpm --filter null-kit run build:watch    # watch mode
pnpm --filter null-kit run dev            # build + dev server (http://localhost:3000/demo/)
pnpm --filter null-kit run typecheck      # TypeScript check
pnpm --filter null-kit exec playwright install --only-shell chromium
pnpm --filter null-kit test               # browser checks after building the library
pnpm storybook                          # Storybook dev at :6006
pnpm docs:dev                           # VitePress docs dev at :5173
```

## Plugin API

```css
@import "tailwindcss";
@plugin "null-kit";

/* Exclude specific components: */
@plugin "null-kit" { exclude: "modal, avatar"; }
```

Custom theme:

```css
@plugin "null-kit/theme" {
  name: "mybrand";
  default: true;
  color-scheme: "light";
  --color-primary: #c6ff00;
}
```

Theme switching: `<html data-theme="dark">` — no JS needed.

The nearest `data-theme` also controls Tailwind's `dark:` utilities. Load the
design fonts with `@import "null-kit/fonts";` at the top of your stylesheet.
This optional stylesheet loads fonts from Google Fonts.

Use `data-null-kit-square` on a container or on `<html>` to force square
corners throughout that region.

## Components

| Component | File | Classes | Status |
|---|---|---|---|
| Button | `lib/components/button.css` | `.btn` `-primary` `-secondary` `-success` `-error` `-warn` `-info` `-ghost` `-inv` `-link` `-sm` `-lg` `-wide` `-block` `-square` | stable |
| Badge | `lib/components/badge.css` | `.badge` `-dot` `-live` `-warn` `-warning` `-err` `-error` `-off` `-idle` `-sync` `-success` `-info` `-secondary` | stable |
| Tag + Cap | `lib/components/tag.css` | `.tag` `-inv` `-acid` `-mag` `-success` `-warn` `-error` `-info` `-secondary` · `.cap` | stable |
| Input | `lib/components/input.css` | `.input` `-success` `-err` | stable |
| Form Field | `lib/components/form-field.css` | `.form-field` `.form-label` `.form-hint` `.form-error` | stable |
| Filter Chips | `lib/components/filter-chip.css` | `.filter-chip` | stable |
| Fieldset | `lib/components/fieldset.css` | `.fieldset` | stable |
| File Input | `lib/components/file-input.css` | `.file-input` | stable |
| Range | `lib/components/range.css` | `.range` | stable |
| Keyboard Shortcuts | `lib/components/kbd.css` | `.kbd` | stable |
| Select | `lib/components/select.css` | `.select` `.select-error` | stable |
| Panel + Labelbar | `lib/components/card.css` | `.panel` `-inv` `-slab` `-slab-sm` `-slab-lg` · `.labelbar` `-acid` `-mag` `-success` `-warn` `-error` `-info` `-secondary` | stable |
| Alert | `lib/components/alert.css` | `.alert` `-success` `-warning` `-error` `-info` `-secondary` | stable |
| Terminal Code Block | `lib/components/code-block.css` | `.code-block` | stable |
| Empty State | `lib/components/empty-state.css` | `.empty-state` `.empty-state-title` `.empty-state-desc` | stable |
| Avatar | `lib/components/avatar.css` | `.avatar` `-ring` `-online` `-offline` `-xs/sm/md/lg/xl` · `.avatar-group` | stable |
| Modal | `lib/components/modal.css` | `.modal` `.modal-box` `.modal-title` `.modal-desc` `.modal-actions` `.modal-backdrop` `.modal-error` `-sm/md/lg/xl/full` | stable |
| Progress | `lib/components/progress.css` | `.progress` `-secondary` `-success` `-error` `-warning` `-info` | stable |
| Drawer | `lib/components/drawer.css` | `.drawer` `.drawer-end` with `.modal` | stable |
| Meter | `lib/components/meter.css` | `.meter` | stable |
| Table | `lib/components/table.css` | `.tbl` | stable |
| Table Toolbar | `lib/components/table-toolbar.css` | `.table-toolbar` `.table-toolbar-controls` `.table-toolbar-actions` | stable |
| Sortable Headers | `lib/components/table-sort.css` | `.table-sort` | stable |
| Description List | `lib/components/description-list.css` | `.description-list` | stable |
| Checkbox | `lib/components/checkbox.css` | `.checkbox` `-error` `-success` | stable |
| Radio | `lib/components/radio.css` | `.radio` `-error` `-success` | stable |
| Toggle | `lib/components/toggle.css` | `.toggle` `-error` `-success` | stable |
| Tabs | `lib/components/tabs.css` | `.tabs` `.tabs-boxed` `.tab` `.tab-active` | stable |
| App Shell | `lib/components/app-shell.css` | `.app-shell` `-header` `-sidebar` `-main` `-menu-toggle` | stable |
| Page Header | `lib/components/page-header.css` | `.page-header` `-content` `-title` `-actions` | stable |
| Skip Link | `lib/components/skip-link.css` | `.skip-link` | stable |
| Breadcrumb | `lib/components/breadcrumb.css` | `.breadcrumb` | stable |
| Menu | `lib/components/menu.css` | `.menu` `.menu-title` | stable |
| Steps | `lib/components/steps.css` | `.steps` `.steps-vertical` `.step` `.step-marker` `.step-complete` | stable |
| Timeline | `lib/components/timeline.css` | `.timeline` `.timeline-time` `.timeline-title` | stable |
| Dropdown | `lib/components/dropdown.css` | `.dropdown-content` `.dropdown-end` `.dropdown-top` `.dropdown-item-active` `.dropdown-divider` | stable |
| Loading | `lib/components/loading.css` | `.loading` `-spin` `-ring` `-pulse` `-dots` `-bars` `-scan` · `-xs` `-sm` `-lg` `-xl` | stable |
| FAB | `lib/components/fab.css` | `.fab` `-secondary` `-success` `-error` `-inv` `-sm` `-lg` `-bottom-left` `-top-right` `-top-left` · `.fab-group` `.fab-actions` `.fab-item` | stable |
| Accordion | `lib/components/accordion.css` | `.accordion` `-plus` `-primary` `-secondary` `-info` `-success` `-warning` `-error` · `> summary` (native) `.accordion-content` | stable |
| Stat | `lib/components/stat.css` | `.stats` `-vertical` `-slab` `-inv` · `.stat` `.stat-title` `.stat-value` `.stat-desc` `.stat-figure` · `.stat-value-primary/secondary/success/error/info/warning` | stable |
| Skeleton | `lib/components/skeleton.css` | `.skeleton` `.skeleton-pulse` | stable |
| Divider | `lib/components/divider.css` | `.divider` `-vertical` `-start` `-end` `-primary` `-secondary` `-success` `-error` `-info` `-warning` | stable |
| Rating | `lib/components/rating.css` | `.rating` `-xs` `-sm` `-lg` `-xl` `-primary` `-secondary` `-success` `-error` `-info` `-warning` · `.rating-item` | stable |

## Utilities

| Utility | File | Classes |
|---|---|---|
| Colors | `lib/utilities/colors.css` | `.bg-{color}` `.text-{color}` `.border-{color}` `.ring-{color}` `.fill-{color}` `.stroke-{color}` — all semantic tokens + raw accents + concrete ramp |
| Glitch | `lib/utilities/glitch.css` | `.glitch` (needs `data-text`) · `.stroke-text` · `.animate-blink/marquee/glitch1/glitch2/crt` |
| Scanlines | `lib/utilities/scanlines.css` | `.scanlines` (::after overlay) · `.noise` (::before texture) |
| Hatched | `lib/utilities/hatched.css` | `.hatched` (45° diagonal lines, light: black, dark: acid) |
| Join | `lib/utilities/join.css` | `.join` `.join-vertical` |
| Radius | `lib/utilities/radius.css` | `.rounded-box` `.rounded-field` `.rounded-selector` `.rounded-none` |
| Glass | `lib/utilities/glass.css` | `.glass` |

## Design Tokens

### Accent colors — theme-invariant

| Var | Hex | Role |
|---|---|---|
| `--acid` | `#c6ff00` | Primary CTA, focus ring |
| `--green` | `#00ff88` | Success |
| `--magenta` | `#ff00a8` | Danger, destructive actions |
| `--cyan` | `#00f0ff` | Info, links, terminal glow |
| `--amber` | `#ffb800` | Warning, caution |
| `--blood` | `#ff2a00` | Critical error |

### Shadows — slab only (no blur)

```css
box-shadow: var(--shadow-slab-sm);   /* 4px offset */
box-shadow: var(--shadow-slab);      /* 8px offset */
box-shadow: var(--shadow-slab-lg);   /* 14px offset */
box-shadow: var(--shadow-slab-acid); /* 8px, always acid */
box-shadow: var(--shadow-slab-mag);  /* 8px, always magenta */
```

## Browser Requirements

Re-entering a dark theme inside a light section of a dark page requires CSS
container style queries for `dark:` utilities on its descendants.

| Feature | Chrome | Firefox | Safari |
|---|---|---|---|
| `color-mix()` | 111 | 113 | 16.2 |
| `@property` | 85 | 128 | 16.4 |
| `@starting-style` (modal) | 117 | 129 | 17.5 |
| `backdrop-filter` (glass) | 76 | 103 | 9 |
| `clip-path` (glitch) | 55 | 54 | 9.1 |
| Popover API (dropdown) | 114 | 125 | 17 |
| CSS Anchor Positioning (dropdown) | 125 | 130 | 18.4 |
