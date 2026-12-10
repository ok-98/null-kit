# File Input

Styles the native file picker and preserves the browser’s filename display. Use a visible label and add `accept` or `multiple` as needed.

## Usage

```html demo
<label>
  Import a CSV
  <input class="file-input" name="import" type="file" accept=".csv,text/csv">
</label>
```

## Invalid and disabled

Set `aria-invalid="true"` when validation fails and use `aria-describedby` to associate the error message. Use the native `disabled` attribute to disable the picker.

```html demo
<div>
  <label for="invalid-file">Import a CSV</label>
  <input class="file-input" id="invalid-file" type="file" aria-invalid="true" aria-describedby="file-error">
  <p id="file-error">Choose a CSV file to continue.</p>
</div>
<label>
  Attachments
  <input class="file-input" type="file" multiple disabled>
</label>
```

## Classes

| Class | Description |
|---|---|
| `.file-input` | Full-width native file input with a styled picker button |
