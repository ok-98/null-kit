# Steps

Show progress through a named sequence using an ordered list. Set `aria-current="step"` on the current item and use `.step-complete` for finished items.

## Horizontal

```html demo
<ol class="steps" role="list" aria-label="Project setup">
  <li class="step step-complete">
    <span class="step-marker" role="img" aria-label="Complete">&#10003;</span>
    <span>Account</span>
  </li>
  <li class="step" aria-current="step">
    <span class="step-marker" aria-hidden="true">2</span>
    <span>Configure</span>
  </li>
  <li class="step">
    <span class="step-marker" aria-hidden="true">3</span>
    <span>Review</span>
  </li>
</ol>
```

Keep `role="list"` so Safari retains list semantics with the custom markers. Label the completion check and hide decorative numbers from assistive technology.

## Vertical

```html demo
<ol class="steps steps-vertical" role="list" aria-label="Import progress">
  <li class="step step-complete">
    <span class="step-marker" role="img" aria-label="Complete">&#10003;</span>
    <span>Choose a file</span>
  </li>
  <li class="step" aria-current="step">
    <span class="step-marker" aria-hidden="true">2</span>
    <span>Map columns and check for missing values</span>
  </li>
  <li class="step">
    <span class="step-marker" aria-hidden="true">3</span>
    <span>Import records</span>
  </li>
</ol>
```

## Classes

| Class | Description |
|---|---|
| `.steps` | Ordered list container |
| `.steps-vertical` | Stacks items vertically |
| `.step` | A list item |
| `.step-complete` | Marks a finished item |
| `.step-marker` | Square for the step number or completion check |
