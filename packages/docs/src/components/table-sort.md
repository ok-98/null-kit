# Sortable Headers

Put a `.table-sort` button with a text `<span>` in each sortable column header. Set `aria-sort="ascending"` or `aria-sort="descending"` on the currently sorted `<th>`. Leave the other headers without `aria-sort`.

```html demo
<table class="tbl" aria-label="Deployments">
  <thead>
    <tr>
      <th scope="col" aria-sort="ascending"><button class="table-sort" type="button"><span>Project</span></button></th>
      <th scope="col"><button class="table-sort" type="button"><span>Environment</span></button></th>
      <th scope="col">Status</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>Console</td><td>Production</td><td>Live</td></tr>
    <tr><td>Docs</td><td>Preview</td><td>Building</td></tr>
    <tr><td>Gateway</td><td>Production</td><td>Failed</td></tr>
  </tbody>
</table>
```

The example shows the initial ascending state. In your app, use the button to reorder the rows and update `aria-sort` to match.

| Class | Description |
|---|---|
| `.table-sort` | Header button with direction indicators driven by its parent’s `aria-sort` |
