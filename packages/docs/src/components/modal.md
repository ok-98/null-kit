# Modal

Full-screen overlay dialog. Hard borders. Slab shadow. Enter/exit animation via `@starting-style`.

## Usage

Put `.modal` on a native `<dialog>`. Open it with `dialog.showModal()` for the backdrop and focus trapping; the examples here use the `open` attribute so they show without a script.

```html demo height=320
<dialog class="modal" open>
  <form method="dialog" class="modal-backdrop"><button aria-label="Close"></button></form>
  <div class="modal-box">
    <div class="modal-title">SYS.DIALOG // CONFIRM</div>
    <p class="modal-desc">Confirm the operation to proceed.</p>
    <div class="modal-actions">
      <button class="btn btn-ghost">CANCEL</button>
      <button class="btn btn-primary">CONFIRM</button>
    </div>
  </div>
</dialog>
```

## Danger variant

Put `.modal-error` on the `<dialog>`.

```html demo height=320
<dialog class="modal modal-error" open>
  <div class="modal-box">
    <div class="modal-title">CONFIRM DESTRUCTION</div>
    <p class="modal-desc">This action is irreversible.</p>
    <div class="modal-actions">
      <button class="btn btn-ghost">CANCEL</button>
      <button class="btn btn-error">DESTROY</button>
    </div>
  </div>
</dialog>
```

## Sizes

Put the size class on the `<dialog class="modal">`. It sets the box's maximum width. Here each box sits in a plain wrapper so all five fit in one frame.

```html demo
<div class="modal-sm"><div class="modal-box">MODAL-SM · 24REM</div></div>
<div class="modal-md"><div class="modal-box">MODAL-MD · 32REM (DEFAULT)</div></div>
<div class="modal-lg"><div class="modal-box">MODAL-LG · 48REM</div></div>
<div class="modal-xl"><div class="modal-box">MODAL-XL · 64REM</div></div>
<div class="modal-full"><div class="modal-box">MODAL-FULL · 100%</div></div>
```

## Click outside to close

Put `<form method="dialog" class="modal-backdrop"><button aria-label="Close"></button></form>` before the box. The invisible button fills the dialog behind the box, so a click outside the box submits the form and closes the dialog without a script. Try it on the first example above.

## Browser requirement

Uses `@starting-style` for open animation. Requires Chrome 117+, Firefox 129+, Safari 17.5+.
