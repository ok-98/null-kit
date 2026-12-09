---
'null-kit': minor
'null-kit-mcp': patch
---

Use black text on magenta and blood fills. Off-white on `--magenta` (3.2:1)
and `--blood` (3.4:1) failed WCAG AA for normal text; black reaches 5.8:1 and
5.6:1. Affects `--color-secondary-content`, `--color-error-content` and the
secondary/error variants of btn, badge, tag, fab, alert and labelbar.
