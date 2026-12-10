# Description List

Use a native `<dl>` for metadata and other term–value pairs. Wrap each group of terms and values in a `<div>`.

```html demo
<dl class="description-list">
  <div>
    <dt>Environment</dt>
    <dd>Production</dd>
  </div>
  <div>
    <dt>Build ID</dt>
    <dd><code>sha256:4b825dc642cb6eb9a060e54bf8d69288fbee4904</code></dd>
  </div>
  <div>
    <dt>Regions</dt>
    <dd>Europe West</dd>
    <dd>North America East</dd>
  </div>
</dl>
```

The list switches from stacked rows to two columns when its own content area reaches `24rem`. Long IDs and URLs wrap within their column.

| Class | Description |
|---|---|
| `.description-list` | Bordered description list with responsive term and value alignment |
