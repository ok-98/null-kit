# Radio

Square radio button on a native `<input type="radio">`. A filled block marks the choice.

## Usage

```html demo
<fieldset>
  <legend>CHANNEL</legend>
  <label><input type="radio" class="radio" name="channel" value="a" checked> ALPHA</label>
  <label><input type="radio" class="radio" name="channel" value="b"> BETA</label>
  <label><input type="radio" class="radio" name="channel" value="c" disabled> GAMMA</label>
</fieldset>
```

## Colors

```html demo
<input type="radio" class="radio radio-success" name="state" checked aria-label="Healthy">
<input type="radio" class="radio radio-error" name="state" aria-label="Failed">
```

## Classes

| Class | Description |
|---|---|
| `.radio` | Base radio |
| `.radio-success` | Green when checked |
| `.radio-error` | Blood when checked. For validation, set `aria-invalid="true"` instead: it marks the border, even when unchecked |
