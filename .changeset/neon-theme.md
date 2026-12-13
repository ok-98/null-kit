---
"null-kit": minor
"null-kit-mcp": patch
---

Add `neon` and `neon-dark` themes: magenta primary, cyan secondary, acid accent. Both are enabled by default alongside light and dark.

Component dark overrides and Tailwind's `dark:` variant now apply to any theme whose name ends in `dark` (`[data-theme$="dark"]`), not only `dark`. Inside those overrides, and in table headers and row hover, colors follow `--color-primary` / `--rule-color` instead of hardcoded acid, so they pick up each theme's colors. Light and dark look unchanged.
