---
"null-kit": minor
"null-kit-mcp": patch
---

Add the opt-in `ash` / `ash-dark` theme pair, a calmer `mono`: charcoal instead of black, steel primary, rust secondary, gray borders, small pale slab shadows, muted accent and status colors, no scanlines

Buttons and FABs now take their shadow from the theme's slab tokens: `--shadow-slab-sm`, and `--shadow-slab` on hover. `--btn-shadow` and `--fab-shadow` replace `--btn-shadow-color` and `--fab-shadow-color`. If your custom theme sets only `--rule-color`, also set `--shadow-slab-sm` and `--shadow-slab`, or its buttons keep the base theme's shadow color

Dark panels, input errors and table row hover now use `--color-base-100` instead of a fixed near-black, so they follow a custom dark canvas
