# Skip Link

Place a `.skip-link` before the page navigation. It appears when focused and jumps to a matching target such as `<main id="main-content" tabindex="-1">`. The negative tabindex lets the link move focus there without adding the main element to the regular tab order.

```html demo
<a class="skip-link" href="about:srcdoc#main-content">Skip to main content</a>
<nav aria-label="Workspace">
  <a href="./app-shell.html" target="_parent">Workspace overview</a>
</nav>
<main id="main-content" tabindex="-1">
  <h2>Deployments</h2>
  <p>See the latest deployments for this workspace.</p>
</main>
```

Tab into the example to reveal the link. Use `href="#main-content"` on your page. The example uses an explicit frame URL for the live demo.

| Class | Description |
|---|---|
| `.skip-link` | Fragment link that appears on focus |
