# Table

Data table with hard borders, alternating row tint, sticky header support.

## Usage

```html demo
<table class="tbl">
  <thead>
    <tr>
      <th>ID</th>
      <th>MODULE</th>
      <th>STATUS</th>
      <th>UPTIME</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><span class="cap">SYS-001</span></td>
      <td>AUTH.MODULE</td>
      <td><span class="badge badge-live">LIVE</span></td>
      <td>99.9%</td>
    </tr>
    <tr>
      <td><span class="cap">SYS-002</span></td>
      <td>DATA.PIPELINE</td>
      <td><span class="badge badge-warning">WARN</span></td>
      <td>98.1%</td>
    </tr>
  </tbody>
</table>
```

## Classes

| Class | Description |
|---|---|
| `.tbl` | Full-width table with borders and row stripes |

Combine with `.badge` for status cells, `.cap` for ID cells.

Use a [Table Toolbar](./table-toolbar) for search and filters, and [Sortable Headers](./table-sort) for columns your app can sort.
