# Divider

3px rule with an optional label. Horizontal by default.

## Usage

```html demo
<div class="divider"></div>
<div class="divider">OR</div>
```

## Label position

```html demo
<div class="divider divider-start">SECTION 01</div>
<div class="divider divider-end">END OF LOG</div>
```

## Vertical

Place it in a flex row:

```html demo
<div style="display: flex; height: 4rem">
  <span>LEFT</span>
  <div class="divider divider-vertical"></div>
  <span>RIGHT</span>
</div>
```

## Colors

```html demo
<div class="divider divider-primary">LIVE</div>
<div class="divider divider-secondary">BETA</div>
<div class="divider divider-success">SYNCED</div>
<div class="divider divider-warning">DEGRADED</div>
<div class="divider divider-error">DANGER</div>
<div class="divider divider-info">NOTE</div>
```

## Classes

| Class | Description |
|---|---|
| `.divider` | Horizontal rule; text inside becomes a centered label |
| `.divider-vertical` | Vertical rule |
| `.divider-start` | Label at the start |
| `.divider-end` | Label at the end |
| `.divider-primary` `-secondary` `-success` `-warning` `-error` `-info` | Rule and label color |
