# Glitch and motion

Animated text and screen effects. Under `prefers-reduced-motion: reduce` they stop: `.glitch` keeps its static color split and `.crt` its scanline grid.

## Glitch

Repeat the element's text in `data-text`. Two offset copies in magenta and cyan flicker over it.

```html demo
<h2 class="glitch" data-text="SIGNAL LOST" style="font-family: var(--font-display); font-size: 48px; margin: 0">SIGNAL LOST</h2>
```

## Stroke text

Hollow outline letters: black in light mode, acid in dark mode.

```html demo
<h2 class="stroke-text" style="font-family: var(--font-display); font-size: 64px; margin: 0">NULL//CORE</h2>
```

## CRT

Flickers the whole element and sweeps a scan line down it.

```html demo
<div class="crt panel" style="padding: 32px; font-family: var(--font-mono)">TERMINAL 07 // AWAITING INPUT_</div>
```

## Animation helpers

```html demo
<span class="animate-blink" style="font-family: var(--font-mono)">● REC</span>
<span class="animate-glitch1 tag tag-secondary">GLITCH 1</span>
<span class="animate-glitch2 tag tag-info">GLITCH 2</span>
<span class="animate-crt tag tag-primary">CRT FLICKER</span>
```

`.animate-marquee` scrolls its content left by half its width, so put the content in twice inside a clipping container:

```html demo
<div style="overflow: hidden; border: 3px solid var(--rule-color)">
  <div class="animate-marquee" style="display: flex; gap: 48px; width: max-content; padding: 12px 0; font-family: var(--font-mono)">
    <span>BREAKING // NODE 07 BACK ONLINE</span><span>LATENCY 12 MS</span><span>ALL SYSTEMS NOMINAL</span>
    <span>BREAKING // NODE 07 BACK ONLINE</span><span>LATENCY 12 MS</span><span>ALL SYSTEMS NOMINAL</span>
  </div>
</div>
```

## Classes

| Class | Effect |
|---|---|
| `.glitch` | Glitching text; needs `data-text` |
| `.stroke-text` | Outlined, hollow text |
| `.crt` | Flicker plus a sweeping scan line |
| `.animate-blink` | On/off blink |
| `.animate-marquee` | Endless horizontal scroll |
| `.animate-glitch1` `.animate-glitch2` | Jitter offsets used by `.glitch` |
| `.animate-crt` | Flicker only |
