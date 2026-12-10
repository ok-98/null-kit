# Radius

`.rounded-box`, `.rounded-field`, `.rounded-selector` and `.rounded-none` all set `border-radius: 0`. They exist so markup written for daisyUI-style themes keeps working, and so a corner rounded by another stylesheet can be squared again.

```html demo
<div class="panel rounded-box" style="padding: 16px">.rounded-box</div>
<input class="input rounded-field" value=".rounded-field" aria-label="Field">
<input type="checkbox" class="checkbox rounded-selector" checked aria-label="Selector">
<button class="btn rounded-none">.rounded-none</button>
```

To square everything on a page, add `data-null-kit-square` to `<html>` (see [Getting started](../getting-started)).
