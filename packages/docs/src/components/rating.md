# Rating

Square rating on native radio inputs. Hovering previews the value. No JavaScript.

## Usage

List the inputs from the **highest value to the lowest**. The container reverses them visually, so the lowest value sits on the left.

```html demo
<div class="rating" role="radiogroup" aria-label="Signal quality">
  <input type="radio" class="rating-item" name="quality" value="5" aria-label="5">
  <input type="radio" class="rating-item" name="quality" value="4" aria-label="4">
  <input type="radio" class="rating-item" name="quality" value="3" aria-label="3" checked>
  <input type="radio" class="rating-item" name="quality" value="2" aria-label="2">
  <input type="radio" class="rating-item" name="quality" value="1" aria-label="1">
</div>
```

Because the order is reversed, the arrow keys move in the opposite direction to what you see.

## Sizes and colors

```html
<div class="rating rating-lg rating-secondary">…</div>
<div class="rating rating-xs rating-warning">…</div>
```

## Classes

| Class | Description |
|---|---|
| `.rating` | Container |
| `.rating-item` | One square, on a radio input |
| `.rating-xs` `-sm` `-lg` `-xl` | Sizes (default 24px) |
| `.rating-primary` `-secondary` `-success` `-warning` `-error` `-info` | Fill color (default acid) |

Disabling any item dims the whole rating.
