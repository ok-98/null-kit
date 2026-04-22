# Meter

Progress / capacity bar. Hard edges. Acid fill by default, magenta for danger.

## Usage

```html
<div class="meter">
  <div class="meter-fill" style="width: 60%"></div>
</div>
```

## Danger variant

```html
<div class="meter meter-mag">
  <div class="meter-fill" style="width: 95%"></div>
</div>
```

## With label

```html
<span class="cap">CAPACITY 60%</span>
<div class="meter">
  <div class="meter-fill" style="width: 60%"></div>
</div>
```

## Classes

| Class | Description |
|---|---|
| `.meter` | Track container |
| `.meter-fill` | Fill bar (set width via inline style or utility) |
| `.meter-mag` | Magenta fill — use for critical/danger levels |
