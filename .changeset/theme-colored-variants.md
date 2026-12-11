---
"null-kit": minor
"null-kit-mcp": patch
---

Checked checkboxes, radios, toggles, ratings, progress bars, the FAB, the active dropdown item and every `-primary`, `-secondary`, `-accent`, `-info`, `-success`, `-warning` and `-error` variant now use the matching theme color (`--color-primary`, `--color-error`, …) and its `-content` color instead of fixed accent colors, so custom themes recolor them. The checkbox tick is now a mask colored by `--checkbox-check`. The default themes look the same, except error toggles and error tooltips, whose thumb and text change from white to black for better contrast. Tooltip text from `data-tip` is now hidden from all screen readers (empty alt text on the generated content), so the trigger's own name and `aria-describedby` are what they announce.
