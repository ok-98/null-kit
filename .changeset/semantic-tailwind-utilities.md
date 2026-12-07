---
"null-kit": patch
"null-kit-mcp": patch
---

Register null-kit's semantic tokens in the Tailwind theme, daisyUI-style: `primary`, `secondary`, `accent`, `neutral`, `base-100/200/300`, `base-content`, `info`, `success`, `warning`, `error`, their `-content` pairs and `rule`, plus `shadow-slab-sm`, `shadow-slab` and `shadow-slab-lg`. They are now real utilities, so variants and modifiers work (`hover:bg-primary`, `md:border-b-rule`, `bg-primary/50`); before, only the plain base-layer classes existed and `hover:` variants produced nothing. Raw palette names (`acid`, `concrete-*`) are not registered.

Add the `--color-accent` and `--color-accent-content` tokens (cyan), and semantic variant aliases `.tag-primary`, `.tag-warning`, `.labelbar-primary`, `.labelbar-warning`, `.btn-warning` and `.input-error`. The MCP server now sends usage instructions, documents only semantic names, and gives each semantic token its Tailwind utility name.
