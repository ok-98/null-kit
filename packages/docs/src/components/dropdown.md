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

```html
<ul popover class="dropdown-content dropdown-end" …>   <!-- align to the trigger's right edge -->
<ul popover class="dropdown-content dropdown-top" …>   <!-- open above the trigger -->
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
