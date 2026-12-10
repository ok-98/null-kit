# Panel + Labelbar

Container component. Hard border, optional slab shadow. Labelbar for section headers.

## Panel

```html demo
<div class="panel">
  Content goes here.
</div>

<div class="panel panel-inv">
  Inverted panel.
</div>

<div class="panel panel-slab-sm">
  Small slab shadow (4px).
</div>
<div class="panel panel-slab">
  Slab shadow (8px).
</div>
<div class="panel panel-slab-lg">
  Large slab shadow (14px).
</div>
```

## Labelbar

Header strip for panels and page sections.

```html demo
<div class="labelbar">SYS.MODULE // STATUS</div>
<div class="labelbar labelbar-primary">LIVE // MONITORING</div>
<div class="labelbar labelbar-secondary">DANGER // ZONE</div>
<div class="labelbar labelbar-success">SYNC // COMPLETE</div>
<div class="labelbar labelbar-warning">LOAD // HIGH</div>
<div class="labelbar labelbar-error">LINK // LOST</div>
<div class="labelbar labelbar-info">NOTE // READ ONLY</div>
```

## Combined

```html demo
<div class="panel">
  <div class="labelbar labelbar-primary">MODULE // ALPHA</div>
  <div style="padding: 16px">
    Panel content with primary labelbar.
  </div>
</div>
```

## Classes

| Class | Description |
|---|---|
| `.panel` | Base container — border, base bg |
| `.panel-inv` | Inverted — filled background |
| `.panel-slab` | 8px slab shadow |
| `.panel-slab-sm` | 4px slab shadow |
| `.panel-slab-lg` | 14px slab shadow |
| `.labelbar` | Section header strip |
| `.labelbar-primary` | Acid background |
| `.labelbar-secondary` | Magenta background |
| `.labelbar-success` `-warning` `-error` `-info` | Green, amber, blood, cyan backgrounds |
