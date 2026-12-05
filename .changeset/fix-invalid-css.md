---
"null-kit": patch
---

Fix invalid CSS: `@property` color registrations used `var()` in `initial-value` (invalid, so browsers dropped all 18 rules), and `.input`'s dark override was a broken selector list mixing a selector with `@media`, so `data-theme="dark"` inputs never got acid text.
