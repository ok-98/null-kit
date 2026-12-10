# Scanlines and noise

Texture overlays drawn with a pseudo-element. Both set `position: relative` on the element.

## Scanlines

```html demo
<div class="scanlines panel panel-inv" style="padding: 32px; font-family: var(--font-mono)">CH 03 // LIVE FEED</div>
```

## Noise

```html demo
<div class="noise panel" style="padding: 32px; font-family: var(--font-mono)">GRAIN // 12% OPACITY</div>
```

Combine them on one element: `.scanlines` uses `::after` and `.noise` uses `::before`.

```html demo
<div class="scanlines noise panel panel-inv" style="padding: 32px; font-family: var(--font-mono)">ANALOG // BOTH LAYERS</div>
```
