# Form Field

Give a form control a consistent label, hint, and validation message. Match the label’s `for` to the control’s `id`, and list the IDs of any hint or error messages in `aria-describedby`.

## Label and hint

```html demo
<div class="form-field">
  <label class="form-label" for="workspace-slug">Workspace slug</label>
  <input class="input" type="text" id="workspace-slug" name="slug" aria-describedby="slug-hint">
  <p class="form-hint" id="slug-hint">Use lowercase letters, numbers, and hyphens.</p>
</div>
<div class="form-field">
  <label class="form-label" for="workspace-region">Region</label>
  <select class="select" id="workspace-region" name="region">
    <option>Europe</option>
    <option>North America</option>
  </select>
</div>
```

## Validation

When validation fails, set `aria-invalid="true"` on the control and connect the error message. `.input`, `.select`, and `.file-input` show their error border from `aria-invalid` alone, so no extra class is needed.

```html demo
<div class="form-field">
  <label class="form-label" for="import-records">Import records</label>
  <input class="file-input" type="file" id="import-records" name="records" accept=".csv,text/csv" aria-invalid="true" aria-describedby="import-error import-hint">
  <p class="form-error" id="import-error">Choose a CSV file to continue.</p>
  <p class="form-hint" id="import-hint">Include column names in the first row.</p>
</div>
```

| Class | Description |
|---|---|
| `.form-field` | Stacks a label, control, and any messages |
| `.form-label` | Monospace label |
| `.form-hint` | Secondary instructions |
| `.form-error` | Validation message with an accent border |
