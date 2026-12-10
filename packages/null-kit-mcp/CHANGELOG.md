# null-kit-mcp

## 0.1.5

### Patch Changes

- 31700c7: Add tooltip, toast, navbar and pagination to the component catalog, and `.btn-active` / `.btn-disabled` to the button entry.
- c6dce57: Expose the utility classes (colors, glitch, scanlines, hatched, join, glass, radius) through a new `null-kit://utilities` resource, and let `get_component` look them up by name.
- 447febf: Ship the MIT LICENSE file with the package.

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
