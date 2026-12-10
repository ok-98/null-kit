# Components

Every null-kit component is a set of CSS classes on plain HTML. No JavaScript: interactive parts use native elements such as `<details>`, `<dialog>`, `<input>` and the Popover API.

All components share the same rules: 3px borders in `--rule-color`, zero radius, slab shadows with no blur, and semantic variants (`-primary`, `-secondary`, `-success`, `-warning`, `-error`, `-info`).

## Actions

| Component | Main class | What it is |
|---|---|---|
| [Button](./button) | `.btn` | Action trigger with a slab shadow on hover. |
| [FAB](./fab) | `.fab` | Floating action button, fixed to a corner. |
| [Dropdown](./dropdown) | `.dropdown-content` | Menu on the Popover API, placed with anchor positioning. |

## Forms

| Component | Main class | What it is |
|---|---|---|
| [Input](./input) | `.input` | Full-width text field. |
| [File Input](./file-input) | `.file-input` | Styled native file picker. |
| [Fieldset](./fieldset) | `.fieldset` | Bordered group of related controls. |
| [Form Field](./form-field) | `.form-field` | Label, control, and supporting messages. |
| [Filter Chips](./filter-chip) | `.filter-chip` | Selectable filters on native checkboxes or radios. |
| [Range](./range) | `.range` | Native slider with a square thumb. |
| [Select](./select) | `.select` | Styled native `<select>`. |
| [Checkbox](./checkbox) | `.checkbox` | Square checkbox with an acid fill. |
| [Radio](./radio) | `.radio` | Square radio button. |
| [Toggle](./toggle) | `.toggle` | Square switch on a checkbox. |
| [Rating](./rating) | `.rating` | Square rating on radio inputs. |

## Status and feedback

| Component | Main class | What it is |
|---|---|---|
| [Alert](./alert) | `.alert` | Full-width notification bar in four severities. |
| [Badge](./badge) | `.badge` | Inline status chip. |
| [Progress](./progress) | `.progress` | Native `<progress>` with a hatched fill. |
| [Loading](./loading) | `.loading` | Square spinners, dots, bars and scan lines. |
| [Skeleton](./skeleton) | `.skeleton` | Placeholder block while content loads. |
| [Empty State](./empty-state) | `.empty-state` | Message and optional action for an empty view. |
| [Modal](./modal) | `.modal` | Overlay dialog with an enter and exit animation. |
| [Drawer](./drawer) | `.modal` + `.drawer` | Side-aligned dialog for navigation or settings. |
| [Toast](./toast) | `.toast` | Corner stack of messages; your app adds and removes them. |
| [Tooltip](./tooltip) | `.tooltip` | Hover and focus label from `data-tip`. |

## Data display

| Component | Main class | What it is |
|---|---|---|
| [Table](./table) | `.tbl` | Data table with hard borders and striped rows. |
| [Table Toolbar](./table-toolbar) | `.table-toolbar` | Wrapping layout for table search, filters, and actions. |
| [Sortable Headers](./table-sort) | `.table-sort` | Header buttons that reflect the table’s sort direction. |
| [Description List](./description-list) | `.description-list` | Responsive term–value pairs for metadata. |
| [Stat](./stat) | `.stats` | Big-number readouts in a bordered strip. |
| [Avatar](./avatar) | `.avatar` | Square image with an optional status dot. |
| [Tag + Cap](./tag) | `.tag` · `.cap` | Category tags and field labels. |
| [Keyboard Shortcuts](./kbd) | `.kbd` | Keycaps for keyboard instructions. |
| [Timeline](./timeline) | `.timeline` | Chronological list of events. |
| [Meter](./meter) | `.meter` | Bounded measurement with native thresholds. |
| [Terminal Code Block](./code-block) | `.code-block` | Monospace panel for commands, config, and logs. |

## Layout and navigation

| Component | Main class | What it is |
|---|---|---|
| [Panel + Labelbar](./panel) | `.panel` · `.labelbar` | Bordered container and section header. |
| [Accordion](./accordion) | `.accordion` | Collapsible section on `<details>`. |
| [Tabs](./tabs) | `.tabs` | Row of tabs, plain or boxed. |
| [Breadcrumb](./breadcrumb) | `.breadcrumb` | Path trail in uppercase mono. |
| [Steps](./steps) | `.steps` | Progress through a named sequence. |
| [Divider](./divider) | `.divider` | Rule with an optional label. |
| [Navbar](./navbar) | `.navbar` | Top bar with start, center and end slots. |
| [App Shell](./app-shell) | `.app-shell` | Responsive top bar, sidebar, and main content. |
| [Page Header](./page-header) | `.page-header` | Title, breadcrumbs, and wrapping page actions. |
| [Skip Link](./skip-link) | `.skip-link` | Focus-revealed link to main content. |
| [Menu](./menu) | `.menu` | Grouped navigation links with a current-page state. |
| [Pagination](./pagination) | `.join` + `.btn` | Page links built from a join of buttons. |
