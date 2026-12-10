# Meter

Display a measurement within a known range using native `<meter>`. The bar color follows the browser’s interpretation of `low`, `high`, and `optimum`.

```html demo
<label>
  Storage used · 40 GB of 100 GB
  <meter class="meter" min="0" max="100" low="65" high="90" optimum="0" value="40">40%</meter>
</label>
<label>
  Storage used · 78 GB of 100 GB
  <meter class="meter" min="0" max="100" low="65" high="90" optimum="0" value="78">78%</meter>
</label>
<label>
  Storage used · 96 GB of 100 GB
  <meter class="meter" min="0" max="100" low="65" high="90" optimum="0" value="96">96%</meter>
</label>
```

In this example, `optimum="0"` makes lower usage preferable. Supply a label and a visible value so users can read the measurement alongside the bar.

| Class | Description |
|---|---|
| `.meter` | Full-width native meter with a hatched bar and threshold colors |
