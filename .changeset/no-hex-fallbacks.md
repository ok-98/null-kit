---
"null-kit": patch
---

Drop the hard-coded hex fallbacks from `var()` calls in the reset, alert, progress, tag, glitch and hatched styles. The tokens are always defined, so rendering is unchanged.
