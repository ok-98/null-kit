# Tabs

Hard-edged tab strip. The active tab sits on the rule and joins the panel below.

## Usage

```html
<div class="tabs" role="tablist">
  <button class="tab" role="tab" aria-selected="true">OVERVIEW</button>
  <button class="tab" role="tab" aria-selected="false">LOGS</button>
  <button class="tab" role="tab" aria-selected="false" disabled>ARCHIVE</button>
</div>
```

`aria-selected="true"` or `.tab-active` marks the active tab. Switching tabs is up to your app: null-kit ships no JavaScript.

## Boxed

```html
<div class="tabs tabs-boxed" role="tablist">
  <button class="tab tab-active" role="tab" aria-selected="true">OVERVIEW</button>
  <button class="tab" role="tab" aria-selected="false">LOGS</button>
</div>
```

## Classes

| Class | Description |
|---|---|
| `.tabs` | Tab strip with bottom rule |
| `.tabs-boxed` | Border wraps the whole strip |
| `.tab` | Single tab (button or link) |
| `.tab-active` | Active tab; same as `aria-selected="true"` |
