# Drawer

A side-aligned [Modal](./modal) for navigation or settings. Add `.drawer` to a native dialog with `.modal` and use `.modal-box` for the panel.

## Start edge

```html demo height=320
<button class="btn btn-primary" type="button" commandfor="workspace-drawer" command="show-modal">Open navigation</button>
<dialog id="workspace-drawer" class="modal drawer" aria-labelledby="workspace-drawer-title">
  <form method="dialog" class="modal-backdrop">
    <button tabindex="-1" aria-label="Close navigation"></button>
  </form>
  <div class="modal-box">
    <h2 class="modal-title" id="workspace-drawer-title">Workspace</h2>
    <form method="dialog"><button class="btn" autofocus>Close</button></form>
    <nav class="menu" aria-label="Workspace">
      <ul role="list">
        <li><a href="./drawer.html" target="_parent" aria-current="page">Drawer</a></li>
        <li><a href="./menu.html" target="_parent">Menu</a></li>
      </ul>
    </nav>
  </div>
</dialog>
```

## End edge

```html demo height=320
<button class="btn" type="button" commandfor="settings-drawer" command="show-modal">Open settings</button>
<dialog id="settings-drawer" class="modal drawer drawer-end" aria-labelledby="settings-drawer-title">
  <div class="modal-box">
    <h2 class="modal-title" id="settings-drawer-title">Display settings</h2>
    <label><input class="checkbox" type="checkbox"> Compact layout</label>
    <form method="dialog"><button class="btn">Done</button></form>
  </div>
</dialog>
```

The examples use the native button `commandfor` and `command` attributes to open the dialog. For browsers without these attributes, call `dialog.showModal()` from the trigger. Escape closes either drawer, and the optional backdrop form closes it on outside click.

| Class | Description |
|---|---|
| `.drawer` | Adds a full-height panel at the inline start edge |
| `.drawer-end` | Places the panel at the inline end edge |

Set `--drawer-width` on the dialog to change the panel width from its default of `22rem`.
