# Modal

Full-screen overlay dialog. Hard borders. Slab shadow. Enter/exit animation via `@starting-style`.

## Usage

```html
<div class="modal">
  <div class="modal-box">
    <div class="modal-title">SYS.DIALOG // CONFIRM</div>
    <p>Confirm the operation to proceed.</p>
    <div class="modal-actions">
      <button class="btn btn-ghost">CANCEL</button>
      <button class="btn btn-primary">CONFIRM</button>
    </div>
  </div>
</div>
```

## Danger variant

```html
<div class="modal">
  <div class="modal-box modal-danger">
    <div class="modal-title">CONFIRM DESTRUCTION</div>
    <p>This action is irreversible.</p>
    <div class="modal-actions">
      <button class="btn btn-ghost">CANCEL</button>
      <button class="btn btn-danger">DESTROY</button>
    </div>
  </div>
</div>
```

## Sizes

```html
<div class="modal-box modal-sm">...</div>
<div class="modal-box modal-md">...</div>
<div class="modal-box modal-lg">...</div>
<div class="modal-box modal-xl">...</div>
<div class="modal-box modal-full">...</div>
```

## Browser requirement

Uses `@starting-style` for open animation. Requires Chrome 117+, Firefox 129+, Safari 17.5+.
