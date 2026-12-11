# Alert

Full-width notification bar with a 3px border, an optional colored icon cell and a close button. Five color variants.

## Usage

```html demo
<div class="alert alert-success">SYSTEM ONLINE — all modules nominal</div>
<div class="alert alert-warning">CAUTION — degraded performance detected</div>
<div class="alert alert-error">CRITICAL FAILURE — immediate action required</div>
<div class="alert alert-info">INFO — scheduled maintenance at 03:00 UTC</div>
```

## Icon, title and close

The alert is a three-column grid: a 48px icon cell, the body, and a 48px close button. Each part is optional.

```html demo
<div class="alert alert-secondary" role="status">
  <span class="alert-icon" aria-hidden="true">✦</span>
  <div class="alert-body">
    <span class="alert-title">Broadcast queued</span>
    <span class="alert-desc">The signal goes out to 12 nodes at 03:00 UTC.</span>
  </div>
  <button class="alert-close" aria-label="Dismiss">✕</button>
</div>
<div class="alert alert-error" role="alert">
  <span class="alert-icon" aria-hidden="true">!</span>
  <div class="alert-body">
    <span class="alert-title">Node offline</span>
    <span class="alert-desc">ND-07 stopped answering heartbeats.</span>
  </div>
  <button class="alert-close" aria-label="Dismiss">✕</button>
</div>
```

## Classes

| Class | Color | Use |
|---|---|---|
| `.alert-success` | Green | Positive outcome, online state |
| `.alert-warning` | Amber | Caution, degraded state |
| `.alert-error` | Blood | Failure, critical state |
| `.alert-info` | Cyan | Informational, neutral |
| `.alert-secondary` | Secondary (magenta by default) | Secondary notices |
| `.alert-icon` | — | 48px icon cell, filled with the variant color |
| `.alert-body` | — | Content cell |
| `.alert-title` | — | Uppercase heading line |
| `.alert-desc` | — | Muted description |
| `.alert-close` | — | 48px close button |
