# null-kit-mcp

## 0.1.8

### Patch Changes

- 3067205: Add the opt-in `ash` / `ash-dark` theme pair, a calmer `mono`: charcoal instead of black, steel primary, rust secondary, gray borders, small pale slab shadows, muted accent and status colors, no scanlines

  Buttons and FABs now take their shadow from the theme's slab tokens: `--shadow-slab-sm`, and `--shadow-slab` on hover. `--btn-shadow` and `--fab-shadow` replace `--btn-shadow-color` and `--fab-shadow-color`. If your custom theme sets only `--rule-color`, also set `--shadow-slab-sm` and `--shadow-slab`, or its buttons keep the base theme's shadow color

  Dark panels, input errors and table row hover now use `--color-base-100` instead of a fixed near-black, so they follow a custom dark canvas

## 0.1.7

### Patch Changes

- 00c1b5d: Describe semantic colors by role (primary: CTAs; secondary: destructive actions) and stop claiming fixed hex values that opt-in themes override. The colors utility now lists `rule` and warns against raw palette classes in markup.
- 00c1b5d: Add classes the catalog was missing: the alert parts (`.alert-icon`, `.alert-body`, `.alert-title`, `.alert-desc`, `.alert-close`), `.avatar-group`, `.modal-desc` and `.tab-active`.

## 0.1.6

### Patch Changes

- 165bdab: Add five opt-in theme pairs, each with a light and a `-dark` theme: `neon` (magenta primary), `mono` (black and white), `ice` (cyan), `phosphor` (green) and `hazard` (amber). Only `light` and `dark` are built in. Enable others with the plugin's `themes` option (`themes: light --default, dark --prefersdark, neon, neon-dark;`, or `neon --default, neon-dark --prefersdark` to make one the default), or link `dist/themes/<name>.css` (export `null-kit/themes/<name>`) next to the prebuilt CSS.

  Component dark overrides and Tailwind's `dark:` variant now apply to any theme whose name ends in `dark` (`[data-theme$="dark"]`), not only `dark`. Inside those overrides, and in table headers and row hover, colors follow `--color-primary` / `--rule-color` instead of hardcoded acid, so they pick up each theme's colors. Light and dark look unchanged.

- 165bdab: Add an opt-in `retro` theme, an easter egg that reskins the components as Windows 95/98: silver 3D bevels, navy title bars, sunken fields, round radios, block progress, property-sheet tabs, yellow tooltips and classic scrollbars. It is a single theme with no dark variant. Enable with the plugin's `themes` option (`themes: light --default, dark --prefersdark, retro;`) or link `dist/themes/retro.css`.

## 0.1.5

### Patch Changes

- cc92a3d: Add App Shell for responsive navigation, Page Header for titles and actions, and Skip Link for keyboard navigation. Include all three components in the MCP catalog.
- b8db527: Add `.code-block-copy`, a small copy button for a code block's caption bar or top corner. null-kit styles it; the docs include a short script that copies the code and announces "Copied".
- b8db527: Terminal Code Block now stays dark in every theme, and null-kit colors highlighted code with its accents. Any Shiki block rendered with the `css-variables` theme, and any highlight.js block, gets the colors and the dark surface, with or without the `.code-block` wrapper, so framework Markdown code blocks work too. Customize the colors with the new `--code-block-*` variables on `:root` or any ancestor. The docs recommend a highlighter and show both setups.
- b8db527: Polish the new layout and table components. Filter chips lift on hover and accept an optional `.filter-chip-count`. The App Shell sidebar sticks to the viewport and scrolls on its own (offset with `--app-shell-sticky-top`). Empty State gains an `.empty-state-icon` slot. `.input` shows its error style from `aria-invalid="true"`, like Select and File Input, and Checkbox, Radio and Toggle show an error border from `aria-invalid="true"` or `:user-invalid`, even when unchecked. Page Header titles scale with their container, and Sortable Headers no longer need a `th` parent for `aria-sort`.
- cc8c909: Add Drawer for side-aligned dialogs, Meter for bounded readings with native thresholds, and Terminal Code Block for horizontally scrollable code and logs. Include all three components in the MCP catalog.
- 66a3f4e: Add Form Field for labels, hints, and validation, Empty State for views with no data, and Description List for responsive term–value pairs. Include all three components in the MCP catalog.
- 31700c7: Add tooltip, toast, navbar and pagination to the component catalog, and `.btn-active` / `.btn-disabled` to the button entry.
- c6dce57: Expose the utility classes (colors, glitch, scanlines, hatched, join, glass, radius) through a new `null-kit://utilities` resource, and let `get_component` look them up by name.
- 447febf: Ship the MIT LICENSE file with the package.
- 15414de: Add Steps for horizontal and vertical progress, File Input for native file pickers, and Keyboard Shortcuts for keycaps. Include all three components in the MCP catalog.
- 234433a: Add Table Toolbar, native Filter Chips, and Sortable Headers with indicators driven by `aria-sort`. Include all three components in the MCP catalog.
- 964abc0: Correct dark utilities for dark-default configurations and use theme colors for semantic buttons. Align the Tailwind plugin’s supported Node.js versions with its PostCSS dependency. Correct the MCP modal and rating examples and report the package version during initialization.
- b8db527: Checked checkboxes, radios, toggles, ratings, progress bars, the FAB, the active dropdown item and every `-primary`, `-secondary`, `-accent`, `-info`, `-success`, `-warning` and `-error` variant now use the matching theme color (`--color-primary`, `--color-error`, …) and its `-content` color instead of fixed accent colors, so custom themes recolor them. The checkbox tick is now a mask colored by `--checkbox-check`. The default themes look the same, except error toggles and error tooltips, whose thumb and text change from white to black for better contrast. Tooltip text from `data-tip` is now hidden from all screen readers (empty alt text on the generated content), so the trigger's own name and `aria-describedby` are what they announce.
- ded5682: Add Timeline for chronological events, Range for native sliders, Menu for grouped navigation, and Fieldset for related form controls. Include all four components in the MCP catalog.

## 0.1.4

### Patch Changes

- b0f7c71: Add a package README, shown on npm, with setup instructions and the list of resources and tools.

## 0.1.3

### Patch Changes

- b3fb909: Use black text on magenta and blood fills. Off-white on `--magenta` (3.2:1)
  and `--blood` (3.4:1) failed WCAG AA for normal text; black reaches 5.8:1 and
  5.6:1. Affects `--color-secondary-content`, `--color-error-content` and the
  secondary/error variants of btn, badge, tag, fab, alert and labelbar.
- c788ed1: Add a styled native select, theme-aware keyboard focus indicators, and
  reduced-motion styles for loaders, dialogs, and dropdowns. Update the component
  catalog and add working tabs and settings form examples.
- 692d717: Remove `.progress-animate` from the Progress catalog entry. The class never existed in null-kit.

## 0.1.2

### Patch Changes

- a9d76db: Register null-kit's semantic tokens in the Tailwind theme, daisyUI-style: `primary`, `secondary`, `accent`, `neutral`, `base-100/200/300`, `base-content`, `info`, `success`, `warning`, `error`, their `-content` pairs and `rule`, plus `shadow-slab-sm`, `shadow-slab` and `shadow-slab-lg`. They are now real utilities, so variants and modifiers work (`hover:bg-primary`, `md:border-b-rule`, `bg-primary/50`); before, only the plain base-layer classes existed and `hover:` variants produced nothing. Raw palette names (`acid`, `concrete-*`) are not registered.

  Add the `--color-accent` and `--color-accent-content` tokens (cyan), and semantic variant aliases `.tag-primary`, `.tag-warning`, `.labelbar-primary`, `.labelbar-warning`, `.btn-warning` and `.input-error`. The MCP server now sends usage instructions, documents only semantic names, and gives each semantic token its Tailwind utility name.

## 0.1.1

### Patch Changes

- 22a825f: Release to verify the CI publish pipeline (npm trusted publishing). No code changes.

## 0.1.0

### Minor Changes

- 7fd4836: Initial release of the null-kit MCP server. Exposes the component catalog and design tokens to AI coding assistants via the Model Context Protocol.

  Resources: `null-kit://components`, `null-kit://tokens`
  Tools: `get_component`, `get_token_group`
