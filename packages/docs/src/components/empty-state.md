# Empty State

Show why a view is empty and, when there’s a clear next action, give users a way to take it. Add `.panel` if the surrounding layout needs a border.

## With an action

```html demo
<section class="panel empty-state">
  <span class="empty-state-icon" aria-hidden="true">+</span>
  <h2 class="empty-state-title">No form fields yet</h2>
  <p class="empty-state-desc">Start with a field for the information you need to collect.</p>
  <a class="btn btn-primary" href="./form-field.html" target="_parent">Browse form field examples</a>
</section>
```

## Message only

```html demo
<section class="empty-state">
  <span class="empty-state-icon hatched" aria-hidden="true"></span>
  <h2 class="empty-state-title">No matching records</h2>
  <p class="empty-state-desc">Try a different search term or remove a filter.</p>
</section>
```

The `.empty-state-icon` is decorative, so hide it with `aria-hidden="true"`. Put a glyph or an inline SVG inside it, or leave it empty and add [`.hatched`](../utilities/hatched) for a pattern.

| Class | Description |
|---|---|
| `.empty-state` | Centers the message and optional action |
| `.empty-state-icon` | Optional square graphic above the title |
| `.empty-state-title` | Short heading that names the state |
| `.empty-state-desc` | Optional explanation or next step |
