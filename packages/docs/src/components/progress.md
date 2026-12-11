# Progress

Native `<progress>` with a hatched diagonal fill. Hard edges. Primary color by default.

## Usage

```html demo
<progress class="progress" value="60" max="100">60%</progress>
```

## Indeterminate

Leave out `value` when the amount is unknown. The track shows etched diagonal lines.

```html demo
<progress class="progress"></progress>
```

## Colors

```html demo
<progress class="progress progress-secondary" value="40" max="100"></progress>
<progress class="progress progress-success" value="100" max="100"></progress>
<progress class="progress progress-warning" value="80" max="100"></progress>
<progress class="progress progress-error" value="95" max="100"></progress>
<progress class="progress progress-info" value="25" max="100"></progress>
```

## With label

```html demo
<label class="cap" for="capacity">CAPACITY 60%</label>
<progress class="progress" id="capacity" value="60" max="100">60%</progress>
```

## Classes

| Class | Description |
|---|---|
| `.progress` | Base bar on a native `<progress>`; primary fill |
| `.progress-secondary` | Secondary fill |
| `.progress-success` | Green fill |
| `.progress-warning` | Amber fill |
| `.progress-error` | Blood fill; use for critical levels |
| `.progress-info` | Cyan fill |

In dark mode the border takes the fill color.
