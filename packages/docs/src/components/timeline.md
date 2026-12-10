# Timeline

Show events in chronological order with a vertical list. Use a `<time>` element with a machine-readable `datetime` when you have a timestamp.

```html demo
<ol class="timeline" role="list" aria-label="Deployment history">
  <li>
    <time class="timeline-time" datetime="2026-03-10T09:00:00Z">09:00 UTC</time>
    <strong class="timeline-title">Build started</strong>
    <p>Building release 2.4.0 from main.</p>
  </li>
  <li>
    <time class="timeline-time" datetime="2026-03-10T09:05:00Z">09:05 UTC</time>
    <strong class="timeline-title">Checks passed</strong>
  </li>
  <li>
    <time class="timeline-time" datetime="2026-03-10T09:08:00Z">09:08 UTC</time>
    <strong class="timeline-title">Release deployed</strong>
    <p>Production is serving 2.4.0.</p>
  </li>
</ol>
```

Keep `role="list"` so Safari retains list semantics with the custom markers.

| Class | Description |
|---|---|
| `.timeline` | Ordered list with a square marker and connector for each event |
| `.timeline-time` | Optional monospace timestamp |
| `.timeline-title` | Optional event heading |
