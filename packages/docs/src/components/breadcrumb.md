# Breadcrumb

Path trail in uppercase mono. Separators are drawn with CSS. The last item is full strength; earlier items are dimmed.

## Usage

```html demo
<nav aria-label="Breadcrumb">
  <ol class="breadcrumb">
    <li><a href="/">ROOT</a></li>
    <li><a href="/nodes">NODES</a></li>
    <li><span aria-current="page">NODE-07</span></li>
  </ol>
</nav>
```

## Classes

| Class | Description |
|---|---|
| `.breadcrumb` | On the `<ol>` or `<ul>`; styles its `<li>` and `<a>` children and adds `>` separators |
