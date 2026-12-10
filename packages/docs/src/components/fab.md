# FAB

Floating action button. Fixed to the bottom-right corner by default, with a slab shadow.

## Usage

```html demo height=220
<button class="fab" aria-label="New node">+</button>
```

## Colors and sizes

```html demo height=220
<button class="fab fab-secondary" aria-label="Broadcast">✦</button>
<button class="fab fab-error fab-sm" aria-label="Abort">✕</button>
<button class="fab fab-inv fab-lg" aria-label="Menu">≡</button>
```

## Position

```html demo height=220
<button class="fab fab-bottom-left" aria-label="Help">?</button>
<button class="fab fab-top-right" aria-label="Close">✕</button>
<button class="fab fab-top-left" aria-label="Back">←</button>
```

## Speed dial

Wrap a `.fab` and its actions in `.fab-group`. The actions show while anything in the group has focus, so they work by click, tap and keyboard.

```html demo height=220
<div class="fab-group">
  <button class="fab" aria-label="Actions">+</button>
  <div class="fab-actions">
    <button class="fab-item fab-secondary" aria-label="Broadcast">✦</button>
    <button class="fab-item fab-success" aria-label="Approve">✓</button>
    <button class="fab-item fab-error" aria-label="Abort">✕</button>
  </div>
</div>
```

The position classes also work on `.fab-group`. In top positions the actions open downward.

## Classes

| Class | Description |
|---|---|
| `.fab` | Fixed-position action button |
| `.fab-secondary` `-success` `-error` `-inv` | Color variants |
| `.fab-sm` `.fab-lg` | Sizes |
| `.fab-bottom-left` `-top-right` `-top-left` | Corner (default bottom-right) |
| `.fab-group` | Speed-dial wrapper; owns the fixed position |
| `.fab-actions` | Action list, shown on focus within the group |
| `.fab-item` | Smaller action button |

Give icon-only buttons an `aria-label`.
