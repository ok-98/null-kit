# Tabs

Use `.tabs` around a row of `.tab` elements. Add `.tabs-boxed` for a bordered
strip.

## Navigation

Use links with real destinations and put `aria-current="page"` on the current
page link.

```html demo
<nav class="tabs" aria-label="System pages">
  <a class="tab" href="#overview" aria-current="page">Overview</a>
  <a class="tab" href="#network">Network</a>
  <a class="tab" href="#storage">Storage</a>
</nav>
```

## Boxed

Add `.tabs-boxed` to wrap the whole strip in a border. `.tab-active` marks the current tab when you can't use `aria-current` or `aria-selected`.

```html demo
<div class="tabs tabs-boxed">
  <button class="tab tab-active">LOGS</button>
  <button class="tab">METRICS</button>
  <button class="tab">TRACES</button>
</div>
```

## Switching panels

Use buttons with `role="tab"` in a labeled `role="tablist"`. Associate each
button and panel using `aria-controls` and `aria-labelledby`. When the
selection changes, update `aria-selected`, the tab stops, and the panels'
`hidden` states together.

The interactive `WithContent` Storybook example implements click selection,
Left and Right arrow navigation with wrapping, Home and End shortcuts, and a
single tab stop in the tab list. Include that behavior in your application when
using the panel pattern.

## Classes

| Class | Description |
|---|---|
| `.tabs` | Tab strip with bottom rule |
| `.tabs-boxed` | Border wraps the whole strip |
| `.tab` | Single tab, on a link or button |
| `.tab-active` | Active tab; `aria-selected="true"` and `aria-current="page"` style it the same way |
