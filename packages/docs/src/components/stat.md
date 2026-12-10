# Stat

Big-number readouts in a bordered strip. Stats sit side by side, with rules between them.

## Usage

```html demo
<div class="stats">
  <div class="stat">
    <div class="stat-title">TOTAL NODES</div>
    <div class="stat-value">4,200</div>
    <div class="stat-desc">↑ 12% from last cycle</div>
  </div>
  <div class="stat">
    <div class="stat-title">ACTIVE THREATS</div>
    <div class="stat-value stat-value-error">7</div>
    <div class="stat-desc">↑ 3 new anomalies</div>
  </div>
</div>
```

## With a figure

A `.stat-figure` sits in a right-hand column beside the text:

```html demo
<div class="stat">
  <div class="stat-figure"><span class="loading loading-bars"></span></div>
  <div class="stat-title">THROUGHPUT</div>
  <div class="stat-value">1.2 GB/s</div>
</div>
```

## Containers

```html
<div class="stats stats-vertical">…</div>
<div class="stats stats-slab">…</div>
<div class="stats stats-inv">…</div>
```

## Classes

| Class | Description |
|---|---|
| `.stats` | Bordered container |
| `.stats-vertical` | Stack stats vertically |
| `.stats-slab` | Slab shadow |
| `.stats-inv` | Inverted colors |
| `.stat` | One readout |
| `.stat-title` `.stat-value` `.stat-desc` | Label, number and note |
| `.stat-figure` | Icon or graphic in a right-hand column |
| `.stat-value-primary` `-secondary` `-success` `-warning` `-error` `-info` | Value color |
