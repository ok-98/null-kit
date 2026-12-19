# null-kit

## 0.5.0

### Minor Changes

- 3067205: Add the opt-in `ash` / `ash-dark` theme pair, a calmer `mono`: charcoal instead of black, steel primary, rust secondary, gray borders, small pale slab shadows, muted accent and status colors, no scanlines

  Buttons and FABs now take their shadow from the theme's slab tokens: `--shadow-slab-sm`, and `--shadow-slab` on hover. `--btn-shadow` and `--fab-shadow` replace `--btn-shadow-color` and `--fab-shadow-color`. If your custom theme sets only `--rule-color`, also set `--shadow-slab-sm` and `--shadow-slab`, or its buttons keep the base theme's shadow color

  Dark panels, input errors and table row hover now use `--color-base-100` instead of a fixed near-black, so they follow a custom dark canvas

### Patch Changes

- 3067205: Fix unreadable table headers in the `mono` theme (black text on black). Themes with a dark primary can set the new `--tbl-head-fg` and `--tbl-head-bg` tokens

## 0.4.0

### Minor Changes

- 165bdab: Add five opt-in theme pairs, each with a light and a `-dark` theme: `neon` (magenta primary), `mono` (black and white), `ice` (cyan), `phosphor` (green) and `hazard` (amber). Only `light` and `dark` are built in. Enable others with the plugin's `themes` option (`themes: light --default, dark --prefersdark, neon, neon-dark;`, or `neon --default, neon-dark --prefersdark` to make one the default), or link `dist/themes/<name>.css` (export `null-kit/themes/<name>`) next to the prebuilt CSS.

  Component dark overrides and Tailwind's `dark:` variant now apply to any theme whose name ends in `dark` (`[data-theme$="dark"]`), not only `dark`. Inside those overrides, and in table headers and row hover, colors follow `--color-primary` / `--rule-color` instead of hardcoded acid, so they pick up each theme's colors. Light and dark look unchanged.

- 165bdab: Add an opt-in `retro` theme, an easter egg that reskins the components as Windows 95/98: silver 3D bevels, navy title bars, sunken fields, round radios, block progress, property-sheet tabs, yellow tooltips and classic scrollbars. It is a single theme with no dark variant. Enable with the plugin's `themes` option (`themes: light --default, dark --prefersdark, retro;`) or link `dist/themes/retro.css`.

## 0.3.0

### Minor Changes

- cc92a3d: Add App Shell for responsive navigation, Page Header for titles and actions, and Skip Link for keyboard navigation. Include all three components in the MCP catalog.
- b8db527: Add `.code-block-copy`, a small copy button for a code block's caption bar or top corner. null-kit styles it; the docs include a short script that copies the code and announces "Copied".
- b8db527: Terminal Code Block now stays dark in every theme, and null-kit colors highlighted code with its accents. Any Shiki block rendered with the `css-variables` theme, and any highlight.js block, gets the colors and the dark surface, with or without the `.code-block` wrapper, so framework Markdown code blocks work too. Customize the colors with the new `--code-block-*` variables on `:root` or any ancestor. The docs recommend a highlighter and show both setups.
- b8db527: Polish the new layout and table components. Filter chips lift on hover and accept an optional `.filter-chip-count`. The App Shell sidebar sticks to the viewport and scrolls on its own (offset with `--app-shell-sticky-top`). Empty State gains an `.empty-state-icon` slot. `.input` shows its error style from `aria-invalid="true"`, like Select and File Input, and Checkbox, Radio and Toggle show an error border from `aria-invalid="true"` or `:user-invalid`, even when unchecked. Page Header titles scale with their container, and Sortable Headers no longer need a `th` parent for `aria-sort`.
- cc8c909: Add Drawer for side-aligned dialogs, Meter for bounded readings with native thresholds, and Terminal Code Block for horizontally scrollable code and logs. Include all three components in the MCP catalog.
- 66a3f4e: Add Form Field for labels, hints, and validation, Empty State for views with no data, and Description List for responsive term–value pairs. Include all three components in the MCP catalog.
- b8db527: `.input-error` and `.input[aria-invalid="true"]` now use the theme's `--color-error` instead of magenta, matching select, file input, checkbox, radio, toggle and `.form-error`. The dark error text now also applies under a system dark preference without `data-theme`.
- 15414de: Add Steps for horizontal and vertical progress, File Input for native file pickers, and Keyboard Shortcuts for keycaps. Include all three components in the MCP catalog.
- 234433a: Add Table Toolbar, native Filter Chips, and Sortable Headers with indicators driven by `aria-sort`. Include all three components in the MCP catalog.
- 964abc0: Correct dark utilities for dark-default configurations and use theme colors for semantic buttons. Align the Tailwind plugin’s supported Node.js versions with its PostCSS dependency. Correct the MCP modal and rating examples and report the package version during initialization.
- b8db527: Checked checkboxes, radios, toggles, ratings, progress bars, the FAB, the active dropdown item and every `-primary`, `-secondary`, `-accent`, `-info`, `-success`, `-warning` and `-error` variant now use the matching theme color (`--color-primary`, `--color-error`, …) and its `-content` color instead of fixed accent colors, so custom themes recolor them. The checkbox tick is now a mask colored by `--checkbox-check`. The default themes look the same, except error toggles and error tooltips, whose thumb and text change from white to black for better contrast. Tooltip text from `data-tip` is now hidden from all screen readers (empty alt text on the generated content), so the trigger's own name and `aria-describedby` are what they announce.
- ded5682: Add Timeline for chronological events, Range for native sliders, Menu for grouped navigation, and Fieldset for related form controls. Include all four components in the MCP catalog.
- 31700c7: Add the Tooltip (`.tooltip`, text in `data-tip`), Toast (`.toast`) and Navbar (`.navbar`) components, plus `.btn-active` and `.btn-disabled` for pagination built from `.join` and `.btn`, as in daisyUI.

  Fix plain-text alerts (`<div class="alert">text</div>`): the text was squeezed into the 48px icon column. An alert with no `.alert-icon`, `.alert-body` or `.alert-close` part is now one padded block.

### Patch Changes

- 31700c7: Fix the `.crt` scan line: it moved by the viewport height instead of the element's, so on anything shorter than the screen it slid out of the box and over the content below. The band now sweeps inside the element only.
- 74722d5: Keep dropdowns reachable near viewport edges and preserve visible checked states for radios, toggles, and ratings in forced colors. Improve modal description contrast and honor custom default theme colors and color schemes.
- 447febf: Ship the MIT LICENSE file with the package.
- c6dce57: Drop the hard-coded hex fallbacks from `var()` calls in the reset, alert, progress, tag, glitch and hatched styles. The tokens are always defined, so rendering is unchanged.

## 0.2.2

### Patch Changes

- a500679: Add a package README, shown on npm, and point the package homepage at the documentation site, https://ok-98.github.io/null-kit/.

## 0.2.1

### Patch Changes

- 1d5f183: Fix `.modal-backdrop` click-outside-to-close: the button inside now fills the dialog and is invisible, and the box stays above the backdrop so clicks on it no longer close the dialog.

## 0.2.0

### Minor Changes

- b3fb909: Use black text on magenta and blood fills. Off-white on `--magenta` (3.2:1)
  and `--blood` (3.4:1) failed WCAG AA for normal text; black reaches 5.8:1 and
  5.6:1. Affects `--color-secondary-content`, `--color-error-content` and the
  secondary/error variants of btn, badge, tag, fab, alert and labelbar.
- c788ed1: Add a styled native select, theme-aware keyboard focus indicators, and
  reduced-motion styles for loaders, dialogs, and dropdowns. Update the component
  catalog and add working tabs and settings form examples.
- 919d808: Make Tailwind dark variants honor nested theme boundaries. Load the design
  fonts with the optional `null-kit/fonts` stylesheet. To keep the previous
  page-wide square-corner reset, add `data-null-kit-square` to `<html>`.

### Patch Changes

- 692d717: Fix the accordion marker: the arrow now turns when an accordion opens, and `.accordion-plus` shows + and −. The selectors only matched nested accordions.

## 0.1.0

### Minor Changes

- 228fbe1: Respect `prefers-reduced-motion: reduce`: `.glitch`, `.crt`, the `.animate-blink/marquee/glitch1/glitch2/crt` helpers and `.skeleton` stop animating. Glitch keeps its static colour split, CRT keeps its scanline grid (the sweep band is hidden). Loading spinners keep running, since they signal status.

## 0.0.8

### Patch Changes

- a9d76db: Register null-kit's semantic tokens in the Tailwind theme, daisyUI-style: `primary`, `secondary`, `accent`, `neutral`, `base-100/200/300`, `base-content`, `info`, `success`, `warning`, `error`, their `-content` pairs and `rule`, plus `shadow-slab-sm`, `shadow-slab` and `shadow-slab-lg`. They are now real utilities, so variants and modifiers work (`hover:bg-primary`, `md:border-b-rule`, `bg-primary/50`); before, only the plain base-layer classes existed and `hover:` variants produced nothing. Raw palette names (`acid`, `concrete-*`) are not registered.

  Add the `--color-accent` and `--color-accent-content` tokens (cyan), and semantic variant aliases `.tag-primary`, `.tag-warning`, `.labelbar-primary`, `.labelbar-warning`, `.btn-warning` and `.input-error`. The MCP server now sends usage instructions, documents only semantic names, and gives each semantic token its Tailwind utility name.

## 0.0.7

### Patch Changes

- 7c32506: Make `data-theme` work on any element, not just `<html>`. Theme tokens now also apply to nested `[data-theme="…"]` elements, which also get the theme's background and text color. Component dark overrides moved from `:root[data-theme="dark"] .x` to `@scope ([data-theme="dark"]) to ([data-theme]:not([data-theme="dark"]))`, so they stop at a nested light subtree. `@scope` needs Chrome 118, Firefox 146 or Safari 17.4.

## 0.0.6

### Patch Changes

- 6b25571: Fix invalid CSS: `@property` color registrations used `var()` in `initial-value` (invalid, so browsers dropped all 18 rules), and `.input`'s dark override was a broken selector list mixing a selector with `@media`, so `data-theme="dark"` inputs never got acid text.

## 0.0.5

### Patch Changes

- b39af76: Mark `postcss` and `postcss-js` as external in the build script so they are not bundled into the plugin output

## 0.0.4

### Patch Changes

- ff68386: refactor css properties

## 0.0.3

### Patch Changes

- 849364e: fix tailwinds overrides

## 0.0.2

### Patch Changes

- fc2d983: fix theming

## 0.1.1

### Patch Changes

- initial beta release
