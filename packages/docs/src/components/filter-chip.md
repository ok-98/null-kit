# Filter Chips

Wrap a native checkbox or radio and a text `<span>` in a `.filter-chip` label. The chip follows the input’s checked, focused, and disabled states. Use checkboxes for multiple selections and radios with a shared name for a single selection.

```html demo
<fieldset class="fieldset">
  <legend>Status</legend>
  <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
    <label class="filter-chip"><input type="checkbox" name="status" value="live" checked><span>Live</span></label>
    <label class="filter-chip"><input type="checkbox" name="status" value="building"><span>Building</span></label>
    <label class="filter-chip"><input type="checkbox" name="status" value="failed"><span>Failed</span></label>
    <label class="filter-chip"><input type="checkbox" name="status" value="archived" disabled><span>Archived</span></label>
  </div>
</fieldset>
```

## Single selection with counts

Give radios a shared `name` so only one chip is selected. Add a `.filter-chip-count` inside the text span to show how many results each filter matches.

```html demo
<fieldset class="fieldset">
  <legend>Environment</legend>
  <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
    <label class="filter-chip"><input type="radio" name="environment" value="all" checked><span>All <span class="filter-chip-count">12</span></span></label>
    <label class="filter-chip"><input type="radio" name="environment" value="production"><span>Production <span class="filter-chip-count">5</span></span></label>
    <label class="filter-chip"><input type="radio" name="environment" value="preview"><span>Preview <span class="filter-chip-count">7</span></span></label>
  </div>
</fieldset>
```

| Class | Description |
|---|---|
| `.filter-chip` | Label for a native checkbox or radio followed by a text span |
| `.filter-chip-count` | Optional count inside the text span |
