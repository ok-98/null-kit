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

## Sizes

```html demo
<div class="rating rating-xs" role="radiogroup" aria-label="Size xs">
  <input type="radio" class="rating-item" name="size-xs" value="5" aria-label="5">
  <input type="radio" class="rating-item" name="size-xs" value="4" aria-label="4">
  <input type="radio" class="rating-item" name="size-xs" value="3" aria-label="3" checked>
  <input type="radio" class="rating-item" name="size-xs" value="2" aria-label="2">
  <input type="radio" class="rating-item" name="size-xs" value="1" aria-label="1">
</div>
<div class="rating rating-sm" role="radiogroup" aria-label="Size sm">
  <input type="radio" class="rating-item" name="size-sm" value="5" aria-label="5">
  <input type="radio" class="rating-item" name="size-sm" value="4" aria-label="4">
  <input type="radio" class="rating-item" name="size-sm" value="3" aria-label="3" checked>
  <input type="radio" class="rating-item" name="size-sm" value="2" aria-label="2">
  <input type="radio" class="rating-item" name="size-sm" value="1" aria-label="1">
</div>
<div class="rating rating-lg" role="radiogroup" aria-label="Size lg">
  <input type="radio" class="rating-item" name="size-lg" value="5" aria-label="5">
  <input type="radio" class="rating-item" name="size-lg" value="4" aria-label="4">
  <input type="radio" class="rating-item" name="size-lg" value="3" aria-label="3" checked>
  <input type="radio" class="rating-item" name="size-lg" value="2" aria-label="2">
  <input type="radio" class="rating-item" name="size-lg" value="1" aria-label="1">
</div>
<div class="rating rating-xl" role="radiogroup" aria-label="Size xl">
  <input type="radio" class="rating-item" name="size-xl" value="5" aria-label="5">
  <input type="radio" class="rating-item" name="size-xl" value="4" aria-label="4">
  <input type="radio" class="rating-item" name="size-xl" value="3" aria-label="3" checked>
  <input type="radio" class="rating-item" name="size-xl" value="2" aria-label="2">
  <input type="radio" class="rating-item" name="size-xl" value="1" aria-label="1">
</div>
```

## Colors

```html demo
<div class="rating rating-primary" role="radiogroup" aria-label="Primary">
  <input type="radio" class="rating-item" name="color-primary" value="5" aria-label="5">
  <input type="radio" class="rating-item" name="color-primary" value="4" aria-label="4" checked>
  <input type="radio" class="rating-item" name="color-primary" value="3" aria-label="3">
  <input type="radio" class="rating-item" name="color-primary" value="2" aria-label="2">
  <input type="radio" class="rating-item" name="color-primary" value="1" aria-label="1">
</div>
<div class="rating rating-secondary" role="radiogroup" aria-label="Secondary">
  <input type="radio" class="rating-item" name="color-secondary" value="5" aria-label="5">
  <input type="radio" class="rating-item" name="color-secondary" value="4" aria-label="4" checked>
  <input type="radio" class="rating-item" name="color-secondary" value="3" aria-label="3">
  <input type="radio" class="rating-item" name="color-secondary" value="2" aria-label="2">
  <input type="radio" class="rating-item" name="color-secondary" value="1" aria-label="1">
</div>
<div class="rating rating-success" role="radiogroup" aria-label="Success">
  <input type="radio" class="rating-item" name="color-success" value="5" aria-label="5">
  <input type="radio" class="rating-item" name="color-success" value="4" aria-label="4" checked>
  <input type="radio" class="rating-item" name="color-success" value="3" aria-label="3">
  <input type="radio" class="rating-item" name="color-success" value="2" aria-label="2">
  <input type="radio" class="rating-item" name="color-success" value="1" aria-label="1">
</div>
<div class="rating rating-warning" role="radiogroup" aria-label="Warning">
  <input type="radio" class="rating-item" name="color-warning" value="5" aria-label="5">
  <input type="radio" class="rating-item" name="color-warning" value="4" aria-label="4" checked>
  <input type="radio" class="rating-item" name="color-warning" value="3" aria-label="3">
  <input type="radio" class="rating-item" name="color-warning" value="2" aria-label="2">
  <input type="radio" class="rating-item" name="color-warning" value="1" aria-label="1">
</div>
<div class="rating rating-error" role="radiogroup" aria-label="Error">
  <input type="radio" class="rating-item" name="color-error" value="5" aria-label="5">
  <input type="radio" class="rating-item" name="color-error" value="4" aria-label="4" checked>
  <input type="radio" class="rating-item" name="color-error" value="3" aria-label="3">
  <input type="radio" class="rating-item" name="color-error" value="2" aria-label="2">
  <input type="radio" class="rating-item" name="color-error" value="1" aria-label="1">
</div>
<div class="rating rating-info" role="radiogroup" aria-label="Info">
  <input type="radio" class="rating-item" name="color-info" value="5" aria-label="5">
  <input type="radio" class="rating-item" name="color-info" value="4" aria-label="4" checked>
  <input type="radio" class="rating-item" name="color-info" value="3" aria-label="3">
  <input type="radio" class="rating-item" name="color-info" value="2" aria-label="2">
  <input type="radio" class="rating-item" name="color-info" value="1" aria-label="1">
</div>
```

## Classes

| Class | Description |
|---|---|
| `.rating` | Container |
| `.rating-item` | One square, on a radio input |
| `.rating-xs` `-sm` `-lg` `-xl` | Sizes (default 24px) |
| `.rating-primary` `-secondary` `-success` `-warning` `-error` `-info` | Fill color (default primary) |

Disabling any item dims the whole rating.
