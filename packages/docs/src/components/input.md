# Input

Text input field. 3px border. No radius. Full-width by default.

## Usage

```html demo
<input class="input" type="text" placeholder="ENTER VALUE...">
<input class="input input-success" type="text" placeholder="VALID">
<input class="input input-error" type="text" placeholder="INVALID">
```

## Textarea

`.input` also works on `<textarea>`:

```html demo
<textarea class="input" rows="4" placeholder="MULTILINE..."></textarea>
```

For `<select>`, use [Select](/components/select).

## Classes

| Class | Description |
|---|---|
| `.input` | Base input or textarea |
| `.input-success` | Success state, green border |
| `.input-error` | Error state in the theme error color, like the other controls. `aria-invalid="true"` applies it too |
