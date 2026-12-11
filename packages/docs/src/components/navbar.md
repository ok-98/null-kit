# Navbar

Top bar with start, center and end slots and a 3px bottom rule.

## Usage

```html demo
<nav class="navbar">
  <div class="navbar-start"><strong>NULL//CORE</strong></div>
  <div class="navbar-center">
    <a class="btn btn-ghost btn-sm" href="#">DOCS</a>
    <a class="btn btn-ghost btn-sm" href="#">LOGS</a>
  </div>
  <div class="navbar-end"><button class="btn btn-primary btn-sm">DEPLOY</button></div>
</nav>
```

## Variants

```html demo
<nav class="navbar navbar-inv">
  <div class="navbar-start">INVERTED</div>
  <div class="navbar-end"><span class="badge badge-live">LIVE</span></div>
</nav>
<br />
<nav class="navbar navbar-primary">
  <div class="navbar-start">PRIMARY</div>
  <div class="navbar-end">v0.2</div>
</nav>
```

## Classes

| Class | Description |
|---|---|
| `.navbar` | Flex bar with a bottom rule |
| `.navbar-start` | Left slot, takes half the free space |
| `.navbar-center` | Middle slot |
| `.navbar-end` | Right slot, takes half the free space |
| `.navbar-inv` | Inverted colors |
| `.navbar-primary` | Primary background |
