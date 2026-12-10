# Terminal Code Block

Use `.panel code-block` with `<pre><code>` for commands, config snippets, and logs. Add a `.labelbar` caption when a filename or context helps.

```html demo
<figure class="panel code-block">
  <figcaption class="labelbar" id="terminal-caption">Terminal</figcaption>
  <pre tabindex="0" role="region" aria-labelledby="terminal-caption"><code>pnpm --filter null-kit run build
pnpm --filter @null-kit/docs run check:demos
pnpm --filter @null-kit/storybook run build-storybook --disable-telemetry</code></pre>
</figure>
```

Use a focusable, named `<pre>` so keyboard users can scroll long lines horizontally. Keep indentation and line breaks inside `<code>` as you want them displayed.

| Class | Description |
|---|---|
| `.code-block` | Adds a monospace code surface and scrolling to a panel |
