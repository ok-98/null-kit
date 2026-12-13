---
"null-kit": minor
"null-kit-mcp": patch
---

Add five opt-in theme pairs, each with a light and a `-dark` theme: `neon` (magenta primary), `mono` (black and white), `ice` (cyan), `phosphor` (green) and `hazard` (amber). Only `light` and `dark` are built in. Enable others with the plugin's `themes` option (`themes: light --default, dark --prefersdark, neon, neon-dark;`, or `neon --default, neon-dark --prefersdark` to make one the default), or link `dist/themes/<name>.css` (export `null-kit/themes/<name>`) next to the prebuilt CSS.

Component dark overrides and Tailwind's `dark:` variant now apply to any theme whose name ends in `dark` (`[data-theme$="dark"]`), not only `dark`. Inside those overrides, and in table headers and row hover, colors follow `--color-primary` / `--rule-color` instead of hardcoded acid, so they pick up each theme's colors. Light and dark look unchanged.
