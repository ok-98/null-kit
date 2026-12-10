# Table Toolbar

Group search, filters, and actions above a table. Place controls in `.table-toolbar-controls` and actions in `.table-toolbar-actions`. Both groups wrap when space is limited.

```html demo
<form class="panel table-toolbar" role="search" aria-label="Deployment filters">
  <div class="table-toolbar-controls">
    <label class="form-field">
      <span class="form-label">Search projects</span>
      <input class="input" type="search" name="query">
    </label>
    <label class="form-field">
      <span class="form-label">Environment</span>
      <select class="select" name="environment">
        <option value="">All environments</option>
        <option value="production">Production</option>
        <option value="preview">Preview</option>
      </select>
    </label>
  </div>
  <div class="table-toolbar-actions">
    <button class="btn" type="reset">Reset filters</button>
  </div>
</form>
```

Use [Form Field](./form-field) for labeled controls and [Filter Chips](./filter-chip) for selectable filters. Handle filtering in your app or submit the form to your server.

| Class | Description |
|---|---|
| `.table-toolbar` | Wraps and aligns the control and action groups |
| `.table-toolbar-controls` | Expands to fit search and filter controls |
| `.table-toolbar-actions` | Aligns buttons at the inline end |
