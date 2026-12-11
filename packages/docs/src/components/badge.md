# Badge

Status indicator. Inline chip with semantic color. 2px border.

## Usage

```html demo
<span class="badge badge-live">LIVE</span>
<span class="badge badge-warning">WARN</span>
<span class="badge badge-error">ERR</span>
<span class="badge badge-off">OFF</span>
<span class="badge badge-idle">IDLE</span>
<span class="badge badge-sync">SYNC</span>
```

## Semantic colors

```html demo
<span class="badge badge-success">OK</span>
<span class="badge badge-info">INFO</span>
<span class="badge badge-secondary">BETA</span>
```

## With a dot

```html demo
<span class="badge badge-live"><span class="badge-dot"></span>ONLINE</span>
<span class="badge badge-error"><span class="badge-dot"></span>DOWN</span>
```

## Classes

| Class | Color | Meaning |
|---|---|---|
| `.badge-live` | Acid (`#c6ff00`) | Active / online |
| `.badge-off` | Concrete-700 | Inactive / disabled |
| `.badge-idle` | Outline only | Idle / standby |
| `.badge-sync` | Cyan (`#00f0ff`) | Syncing / in-progress |
| `.badge-success` | Green (`#00ff88`) | Success |
| `.badge-warning` | Amber (`#ffb800`) | Warning / degraded |
| `.badge-error` | Blood (`#ff2a00`) | Error / failed |
| `.badge-info` | Cyan (`#00f0ff`) | Information |
| `.badge-secondary` | Secondary (magenta by default) | Secondary emphasis |
| `.badge-dot` | — | Status dot inside a badge |
