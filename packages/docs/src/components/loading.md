# Loading

Square status indicators drawn in CSS. They take the current text color. Under `prefers-reduced-motion: reduce` they hold still, so pair them with a text label or `aria-label` that says what is loading.

## Usage

```html demo
<span class="loading loading-spin" role="status" aria-label="Loading"></span>
<span class="loading loading-ring" role="status" aria-label="Loading"></span>
<span class="loading loading-pulse" role="status" aria-label="Loading"></span>
<span class="loading loading-dots" role="status" aria-label="Loading"></span>
<span class="loading loading-bars" role="status" aria-label="Loading"></span>
<span class="loading loading-scan" role="status" aria-label="Loading"></span>
```

## Sizes

```html demo
<span class="loading loading-spin loading-xs"></span>
<span class="loading loading-spin loading-sm"></span>
<span class="loading loading-spin"></span>
<span class="loading loading-spin loading-lg"></span>
<span class="loading loading-spin loading-xl"></span>
```

## Classes

| Class | Description |
|---|---|
| `.loading` | Base; combine with one style below |
| `.loading-spin` | Rotating L-bracket |
| `.loading-ring` | Square ring with one bright side |
| `.loading-pulse` | Solid square, fading |
| `.loading-dots` | Three blinking squares |
| `.loading-bars` | Three-bar equalizer |
| `.loading-scan` | Box with a sweeping line |
| `.loading-xs` `-sm` `-lg` `-xl` | Sizes (default 1.5rem) |
