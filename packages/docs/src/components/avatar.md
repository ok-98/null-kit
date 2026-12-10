# Avatar

Square image container with optional status indicator. No border radius.

## Usage

Put an image or initials in a `<div>` or `<span>` inside `.avatar`. The inner element is the square that gets sized, filled and ringed.

```html demo
<div class="avatar">
  <div><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 4'%3E%3Crect width='4' height='4' fill='%23c6ff00'/%3E%3Cpath d='M0 4L4 0' stroke='%23000' stroke-width='.6'/%3E%3C/svg%3E" alt="Operator"></div>
</div>
<div class="avatar">
  <span>K7</span>
</div>
```

## Status ring

```html demo
<div class="avatar avatar-ring"><span>RX</span></div>
<div class="avatar avatar-online"><span>ON</span></div>
<div class="avatar avatar-offline"><span>OF</span></div>
```

## Sizes

```html demo
<div class="avatar avatar-xs"><span>XS</span></div>
<div class="avatar avatar-sm"><span>SM</span></div>
<div class="avatar avatar-md"><span>MD</span></div>
<div class="avatar avatar-lg"><span>LG</span></div>
<div class="avatar avatar-xl"><span>XL</span></div>
```

## Group

```html demo
<div class="avatar-group">
  <div class="avatar avatar-md"><span>A1</span></div>
  <div class="avatar avatar-md"><span>B2</span></div>
  <div class="avatar avatar-md"><span>C3</span></div>
</div>
```

## Classes

| Class | Description |
|---|---|
| `.avatar` | Base square container |
| `.avatar-ring` | Acid border ring |
| `.avatar-online` | Acid status dot |
| `.avatar-offline` | Grey status dot |
| `.avatar-xs/sm/md/lg/xl` | Size variants |
| `.avatar-group` | Overlapping stack |
