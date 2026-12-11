---
"null-kit": minor
"null-kit-mcp": patch
---

Polish the new layout and table components. Filter chips lift on hover and accept an optional `.filter-chip-count`. The App Shell sidebar sticks to the viewport and scrolls on its own (offset with `--app-shell-sticky-top`). Empty State gains an `.empty-state-icon` slot. `.input` shows its error style from `aria-invalid="true"`, like Select and File Input, and Checkbox, Radio and Toggle show an error border from `aria-invalid="true"` or `:user-invalid`, even when unchecked. Page Header titles scale with their container, and Sortable Headers no longer need a `th` parent for `aria-sort`.
