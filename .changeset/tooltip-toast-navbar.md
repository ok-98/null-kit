---
"null-kit": minor
---

Add the Tooltip (`.tooltip`, text in `data-tip`), Toast (`.toast`) and Navbar (`.navbar`) components, plus `.btn-active` and `.btn-disabled` for pagination built from `.join` and `.btn`, as in daisyUI.

Fix plain-text alerts (`<div class="alert">text</div>`): the text was squeezed into the 48px icon column. An alert with no `.alert-icon`, `.alert-body` or `.alert-close` part is now one padded block.
