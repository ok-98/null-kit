# App Shell

Use App Shell for a top bar, workspace navigation, and a main content area. The sidebar appears when the shell is at least `56rem` wide. Below that width, a button can open the same navigation in a [Drawer](./drawer).

```html demo height=440
<div class="app-shell" style="--app-shell-min-height: 0px;">
  <a class="skip-link" href="about:srcdoc#shell-content">Skip to main content</a>
  <header class="navbar app-shell-header">
    <button class="btn btn-sm app-shell-menu-toggle" type="button" commandfor="shell-drawer" command="show-modal">Menu</button>
    <strong>Release Console</strong>
  </header>
  <aside class="app-shell-sidebar">
    <nav class="menu" aria-label="Workspace">
      <ul role="list">
        <li><a href="./table.html" target="_parent">Deployments</a></li>
        <li><a href="./timeline.html" target="_parent">History</a></li>
      </ul>
    </nav>
  </aside>
  <main class="app-shell-main" id="shell-content" tabindex="-1">
    <header class="page-header">
      <div class="page-header-content">
        <h1 class="page-header-title">Deployments</h1>
      </div>
    </header>
    <table class="tbl" aria-label="Deployments">
      <thead><tr><th scope="col">Project</th><th scope="col">Status</th></tr></thead>
      <tbody>
        <tr><td>Console</td><td>Live</td></tr>
        <tr><td>Docs</td><td>Building</td></tr>
      </tbody>
    </table>
  </main>
  <dialog class="modal drawer" id="shell-drawer" aria-label="Workspace navigation">
    <div class="modal-box">
      <form method="dialog"><button class="btn" autofocus>Close</button></form>
      <nav class="menu" aria-label="Workspace">
        <ul role="list">
          <li><a href="./table.html" target="_parent">Deployments</a></li>
          <li><a href="./timeline.html" target="_parent">History</a></li>
        </ul>
      </nav>
    </div>
  </dialog>
</div>
```

The sidebar sticks to the top of the viewport while the page scrolls, and long navigation scrolls inside it. If your header is sticky too, set `--app-shell-sticky-top` to its height so the sidebar stays below it.

In your app, use `href="#shell-content"` for the [Skip Link](./skip-link). The example uses an explicit frame URL because the demo runs inside an iframe. Open the Drawer with the button command shown above or call `dialog.showModal()` from your app.

| Class | Description |
|---|---|
| `.app-shell` | Responsive grid and container |
| `.app-shell-header` | Top bar spanning both columns |
| `.app-shell-sidebar` | Navigation area shown on wide layouts |
| `.app-shell-main` | Padded main content area |
| `.app-shell-menu-toggle` | Drawer trigger shown on narrow layouts |
