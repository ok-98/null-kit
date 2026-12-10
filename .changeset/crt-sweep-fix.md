---
"null-kit": patch
---

Fix the `.crt` scan line: it moved by the viewport height instead of the element's, so on anything shorter than the screen it slid out of the box and over the content below. The band now sweeps inside the element only.
