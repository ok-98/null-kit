# Menu

Group navigation links in a sidebar or settings panel. Put `.menu` on a labeled `<nav>`, use `.menu-title` for optional section headings, and set `aria-current="page"` on the current link.

```html demo
<nav class="menu" aria-label="Component examples">
  <h2 class="menu-title">Layout</h2>
  <ul role="list">
    <li><a href="./menu.html" target="_parent" aria-current="page">Menu</a></li>
    <li><a href="./steps.html" target="_parent">Steps</a></li>
    <li><a href="./timeline.html" target="_parent">Timeline</a></li>
  </ul>
  <h2 class="menu-title">Forms</h2>
  <ul role="list">
    <li><a href="./fieldset.html" target="_parent">Fieldset</a></li>
    <li><a href="./range.html" target="_parent">Range</a></li>
  </ul>
</nav>
```

Choose a heading level that fits the page and keep `role="list"` to preserve list semantics in Safari. Links follow the browser’s native tab order.

| Class | Description |
|---|---|
| `.menu` | Bordered navigation container with vertically stacked links |
| `.menu-title` | Optional section heading |
