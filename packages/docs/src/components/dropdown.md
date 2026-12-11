# Dropdown

Menu on the native Popover API, placed with CSS Anchor Positioning. No JavaScript: the browser handles opening, light dismiss and the Escape key.

## Usage

Link the trigger and the menu with `popovertarget`, and give them the same anchor name. The name must be a unique `--` identifier for each dropdown on the page.

```html demo height=260
<button class="btn" popovertarget="node-menu" style="anchor-name: --node-menu">
  ACTIONS ▾
</button>

<ul id="node-menu" popover class="dropdown-content" style="position-anchor: --node-menu">
  <li><button class="dropdown-item-active">INSPECT</button></li>
  <li><button>RESTART</button></li>
  <li class="dropdown-divider" role="separator"></li>
  <li><button>DECOMMISSION</button></li>
</ul>
```

## Position

Add `.dropdown-end` to align the menu with the trigger's right edge, or `.dropdown-top` to open it above the trigger. Click the buttons below.

The menu can flip to stay on screen where `position-try` is supported. Long menus scroll within the viewport.

```html demo height=300
<div style="display: flex; justify-content: space-between; align-items: flex-end; height: 240px">
  <button class="btn" popovertarget="up-menu" style="anchor-name: --up-menu">OPEN ABOVE ▴</button>
  <ul id="up-menu" popover class="dropdown-content dropdown-top" style="position-anchor: --up-menu">
    <li><button>EXPORT LOG</button></li>
    <li><button>CLEAR LOG</button></li>
  </ul>

  <button class="btn" popovertarget="end-menu" style="anchor-name: --end-menu; align-self: flex-start">ALIGN END ▾</button>
  <ul id="end-menu" popover class="dropdown-content dropdown-end" style="position-anchor: --end-menu">
    <li><button>SETTINGS</button></li>
    <li><button>SIGN OUT</button></li>
  </ul>
</div>
```

## Classes

| Class | Description |
|---|---|
| `.dropdown-content` | Menu panel on a `[popover]` element; styles its `<a>`, `<button>` and `<label>` items |
| `.dropdown-end` | Align to the trigger's right edge |
| `.dropdown-top` | Open above the trigger |
| `.dropdown-item-active` | Current or selected item |
| `.dropdown-divider` | Rule between groups of items |

Needs the Popover API and CSS Anchor Positioning: Chrome 125, Firefox 130, Safari 18.4 or later.
