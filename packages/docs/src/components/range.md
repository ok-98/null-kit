# Range

Style a native `<input type="range">` with a square thumb and thick track. Use `min`, `max`, and `step` to set the available values. Arrow keys adjust the value once the slider has focus.

```html demo
<label>
  Volume
  <input class="range" type="range" name="volume" min="0" max="100" step="5" value="60">
</label>
<label>
  Monitor output
  <input class="range" type="range" min="0" max="100" value="40" disabled>
</label>
```

| Class | Description |
|---|---|
| `.range` | Full-width slider with keyboard focus and a native disabled state |
