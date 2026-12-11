# Toggle

Square switch on a native `<input type="checkbox">`.

## Usage

```html demo
<label>
  <input type="checkbox" class="toggle" checked>
  BROADCAST TELEMETRY
</label>

<input type="checkbox" class="toggle" disabled aria-label="Locked">
```

For an on/off setting that takes effect at once, add `role="switch"` so screen readers announce it as a switch.

## Colors

```html demo
<input type="checkbox" class="toggle toggle-success" checked aria-label="Auto-heal">
<input type="checkbox" class="toggle toggle-error" aria-label="Kill switch">
```

## Classes

| Class | Description |
|---|---|
| `.toggle` | Base switch |
| `.toggle-success` | Green when on |
| `.toggle-error` | Blood when on. For validation, set `aria-invalid="true"` instead: it marks the border, even when off |
