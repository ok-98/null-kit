# null-kit

## 0.3.0

### Minor Changes

- 31700c7: Add the Tooltip (`.tooltip`, text in `data-tip`), Toast (`.toast`) and Navbar (`.navbar`) components, plus `.btn-active` and `.btn-disabled` for pagination built from `.join` and `.btn`, as in daisyUI.

  Fix plain-text alerts (`<div class="alert">text</div>`): the text was squeezed into the 48px icon column. An alert with no `.alert-icon`, `.alert-body` or `.alert-close` part is now one padded block.

### Patch Changes

- 31700c7: Fix the `.crt` scan line: it moved by the viewport height instead of the element's, so on anything shorter than the screen it slid out of the box and over the content below. The band now sweeps inside the element only.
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
