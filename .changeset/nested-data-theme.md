---
"null-kit": patch
---

Make `data-theme` work on any element, not just `<html>`. Theme tokens now also apply to nested `[data-theme="…"]` elements, which also get the theme's background and text color. Component dark overrides moved from `:root[data-theme="dark"] .x` to `@scope ([data-theme="dark"]) to ([data-theme]:not([data-theme="dark"]))`, so they stop at a nested light subtree. `@scope` needs Chrome 118, Firefox 146 or Safari 17.4.
