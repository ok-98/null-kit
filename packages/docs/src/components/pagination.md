# Pagination

No class of its own: a [`.join`](../utilities/join) of `.btn`s, as in daisyUI. Mark the current page with `.btn-active` and `aria-current="page"`.

## Usage

```html demo
<nav class="join" aria-label="Pagination">
  <a class="btn" href="#">1</a>
  <a class="btn btn-active" href="#" aria-current="page">2</a>
  <a class="btn" href="#">3</a>
  <a class="btn" href="#">4</a>
</nav>
```

## With prev, next and a gap

```html demo
<nav class="join" aria-label="Pagination">
  <a class="btn btn-sm btn-disabled" aria-disabled="true" aria-label="Previous page">«</a>
  <a class="btn btn-sm btn-active" href="#" aria-current="page">1</a>
  <a class="btn btn-sm" href="#">2</a>
  <span class="btn btn-sm btn-disabled" aria-hidden="true">…</span>
  <a class="btn btn-sm" href="#">99</a>
  <a class="btn btn-sm" href="#" aria-label="Next page">»</a>
</nav>
```

## Classes

| Class | Description |
|---|---|
| `.join` | Groups the buttons into one strip |
| `.btn-active` | Current page: pressed, acid fill |
| `.btn-disabled` | Faded and not clickable, for a link that can't use `disabled` |
