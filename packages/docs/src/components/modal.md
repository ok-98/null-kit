# Modal

Full-screen overlay dialog. Hard borders. Slab shadow. Enter/exit animation via `@starting-style`.

## Usage

Put `.modal` on a native `<dialog>`. Open it with `dialog.showModal()` for the backdrop and focus trapping; the examples here use the `open` attribute so they show without a script.

```html demo height=320
<dialog class="modal" open>
  <div class="modal-box">
    <div class="modal-title">SYS.DIALOG // CONFIRM</div>
    <p>Confirm the operation to proceed.</p>
    <div class="modal-actions">
      <button class="btn btn-ghost">CANCEL</button>
      <button class="btn btn-primary">CONFIRM</button>
    </div>
  </div>
</dialog>
```

## Danger variant

```html demo height=320
<dialog class="modal" open>
  <div class="modal-box modal-error">
    <div class="modal-title">CONFIRM DESTRUCTION</div>
    <p>This action is irreversible.</p>
    <div class="modal-actions">
      <button class="btn btn-ghost">CANCEL</button>
      <button class="btn btn-error">DESTROY</button>
    </div>
  </div>
</dialog>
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
