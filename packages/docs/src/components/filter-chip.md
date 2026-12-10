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

| Class | Description |
|---|---|
| `.filter-chip` | Label for a native checkbox or radio followed by a text span |
