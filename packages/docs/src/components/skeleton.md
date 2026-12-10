# Skeleton

Placeholder block while content loads, with a hard sweep across it. Set the size with your own utilities or styles.

## Usage

```html demo
<div aria-busy="true" aria-label="Loading report">
  <span class="skeleton" style="width: 100%; height: 160px"></span>
  <span class="skeleton" style="width: 60%; height: 20px"></span>
  <span class="skeleton" style="width: 90%; height: 14px"></span>
</div>
```

## Flicker

```html demo
<span class="skeleton skeleton-pulse" style="width: 100%; height: 14px"></span>
```

## Classes

| Class | Description |
|---|---|
| `.skeleton` | Block placeholder with a sweeping shine |
| `.skeleton-pulse` | Glitchy flicker instead of the sweep |

Under `prefers-reduced-motion: reduce` the placeholder holds still.
