# Page Header

Place the page heading and any breadcrumbs in `.page-header-content`. Add actions in `.page-header-actions` when users need them. The actions wrap below the title when space is limited.

```html demo
<header class="page-header">
  <div class="page-header-content">
    <nav aria-label="Breadcrumb">
      <ol class="breadcrumb" role="list">
        <li>Workspace</li>
        <li aria-current="page">Deployments</li>
      </ol>
    </nav>
    <h1 class="page-header-title">Deployments</h1>
  </div>
  <div class="page-header-actions">
    <a class="btn" href="./timeline.html" target="_parent">Deployment history</a>
  </div>
</header>
```

| Class | Description |
|---|---|
| `.page-header` | Wraps and aligns the content and actions |
| `.page-header-content` | Contains the title and optional breadcrumbs |
| `.page-header-title` | Styles the page heading |
| `.page-header-actions` | Groups links or buttons |
