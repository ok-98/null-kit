# Input

Text input field. 3px border. No radius. Full-width by default.

## Usage

```html
<input class="input" type="text" placeholder="ENTER VALUE...">
<input class="input input-success" type="text" placeholder="VALID">
<input class="input input-error" type="text" placeholder="INVALID">
```

## Textarea and select

`.input` also works on `<textarea>` and `<select>`:

```html
<textarea class="input" rows="4" placeholder="MULTILINE..."></textarea>

<select class="input">
  <option>NOMINAL // 48 Hz</option>
  <option>MAXIMUM // 240 Hz</option>
</select>
```

## Classes

| Class | Description |
|---|---|
| `.input` | Base input, textarea or select |
| `.input-success` | Success state, green border |
| `.input-error` | Error state, blood border |
