# Checkbox

Square checkbox on a native `<input type="checkbox">`. 3px border, primary-color fill when checked.

## Usage

```html demo
<label>
  <input type="checkbox" class="checkbox" checked>
  ENABLE TELEMETRY
</label>

<input type="checkbox" class="checkbox" disabled aria-label="Locked">
```

## Colors

```html demo
<input type="checkbox" class="checkbox checkbox-success" checked aria-label="Verified">
<input type="checkbox" class="checkbox checkbox-error" checked aria-label="Purge">
```

## Classes

| Class | Description |
|---|---|
| `.checkbox` | Base checkbox |
| `.checkbox-success` | Green fill when checked |
| `.checkbox-error` | Blood fill when checked. For validation, set `aria-invalid="true"` instead: it marks the border, even when unchecked |
