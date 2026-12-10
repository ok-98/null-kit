# Toast

Fixed stack of messages in a corner of the screen, usually `.alert`s.

CSS places the stack and fades each new message in. Your app shows a toast by adding a child and dismisses it by removing it. Put `role="status"` on the container (or `role="alert"` for errors) so screen readers announce new messages.

## Usage

Bottom end by default. The demos below override `position` to stay inside the box.

```html demo
<div style="position: relative; height: 10rem; border: 3px dashed currentColor">
  <div class="toast" role="status" style="position: absolute">
    <div class="alert alert-info">NEW MESSAGE</div>
    <div class="alert alert-success">FILE SAVED</div>
  </div>
</div>
```

## Placement

Combine one horizontal and one vertical class.

```html demo
<div style="position: relative; height: 14rem; border: 3px dashed currentColor">
  <div class="toast toast-top toast-start" style="position: absolute; --toast-min-width: 0"><span class="badge">TOP START</span></div>
  <div class="toast toast-top toast-center" style="position: absolute; --toast-min-width: 0"><span class="badge">TOP CENTER</span></div>
  <div class="toast toast-top toast-end" style="position: absolute; --toast-min-width: 0"><span class="badge">TOP END</span></div>
  <div class="toast toast-middle toast-center" style="position: absolute; --toast-min-width: 0"><span class="badge">MIDDLE</span></div>
  <div class="toast toast-bottom toast-start" style="position: absolute; --toast-min-width: 0"><span class="badge">BOTTOM START</span></div>
  <div class="toast toast-bottom toast-end" style="position: absolute; --toast-min-width: 0"><span class="badge">BOTTOM END</span></div>
</div>
```

## Classes

| Class | Description |
|---|---|
| `.toast` | Fixed container; children stack with a gap and fade in |
| `.toast-start` `-center` `-end` | Horizontal position (end is the default) |
| `.toast-top` `-middle` `-bottom` | Vertical position (bottom is the default) |
