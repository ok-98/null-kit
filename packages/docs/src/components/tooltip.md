# Tooltip

Short label shown on hover and on keyboard focus. CSS only: the text comes from `data-tip`.

## Usage

Wrap the trigger. Give an icon-only trigger its own `aria-label`: screen readers don't read `data-tip`.

```html demo
<span class="tooltip" data-tip="COPY TO CLIPBOARD">
  <button class="btn btn-square" aria-label="Copy">⧉</button>
</span>
```

## Screen readers

Screen readers never read `data-tip`. When the tip adds information beyond the trigger's name, repeat it in a hidden element and point `aria-describedby` at it:

```html demo
<span class="tooltip" data-tip="DEPLOYS TO PRODUCTION">
  <button class="btn btn-primary" aria-describedby="deploy-tip">Deploy</button>
</span>
<span id="deploy-tip" hidden>Deploys to production</span>
```

Tooltips appear on hover and focus only, so keep anything essential, like an error or a required step, in visible text.

## Placement

Top by default.

```html demo
<div style="display: flex; gap: 3rem; padding: 3rem 6rem; flex-wrap: wrap">
  <span class="tooltip tooltip-open tooltip-top" data-tip="TOP"><button class="btn">TOP</button></span>
  <span class="tooltip tooltip-open tooltip-bottom" data-tip="BOTTOM"><button class="btn">BOTTOM</button></span>
  <span class="tooltip tooltip-open tooltip-left" data-tip="LEFT"><button class="btn">LEFT</button></span>
  <span class="tooltip tooltip-open tooltip-right" data-tip="RIGHT"><button class="btn">RIGHT</button></span>
</div>
```

## Colors

```html demo
<div style="display: flex; gap: 1rem; padding-top: 3rem; flex-wrap: wrap">
  <span class="tooltip tooltip-open tooltip-primary" data-tip="PRIMARY"><button class="btn">A</button></span>
  <span class="tooltip tooltip-open tooltip-secondary" data-tip="SECONDARY"><button class="btn">B</button></span>
  <span class="tooltip tooltip-open tooltip-accent" data-tip="ACCENT"><button class="btn">C</button></span>
  <span class="tooltip tooltip-open tooltip-info" data-tip="INFO"><button class="btn">D</button></span>
  <span class="tooltip tooltip-open tooltip-success" data-tip="SUCCESS"><button class="btn">E</button></span>
  <span class="tooltip tooltip-open tooltip-warning" data-tip="WARNING"><button class="btn">F</button></span>
  <span class="tooltip tooltip-open tooltip-error" data-tip="ERROR"><button class="btn">G</button></span>
</div>
```

## Classes

| Class | Description |
|---|---|
| `.tooltip` | Wrapper; shows `data-tip` on hover or focus inside |
| `.tooltip-top` `-bottom` `-left` `-right` | Placement (top is the default) |
| `.tooltip-open` | Always visible |
| `.tooltip-primary` `-secondary` `-accent` `-info` `-success` `-warning` `-error` | Color |
