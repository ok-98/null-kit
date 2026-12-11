# Terminal Code Block

Use `.panel code-block` with `<pre><code>` for commands, config snippets, and logs. Add a `.labelbar` caption when a filename or context helps. The code surface stays dark in every theme, like a terminal.

```html demo
<figure class="panel code-block">
  <figcaption class="labelbar" id="terminal-caption">Terminal</figcaption>
  <pre tabindex="0" role="region" aria-labelledby="terminal-caption"><code>pnpm --filter null-kit run build
pnpm --filter @null-kit/docs run check:demos
pnpm --filter @null-kit/storybook run build-storybook --disable-telemetry</code></pre>
</figure>
```

Use a focusable, named `<pre>` so keyboard users can scroll long lines horizontally. Keep indentation and line breaks inside `<code>` as you want them displayed.

## Copy button

Add a `.code-block-copy` button to the caption bar, or as the first child of the `.code-block` to place it in the code’s top corner. null-kit styles the button; copying needs the short script below, added once per page. It handles every copy button, including ones added later.

```html demo
<figure class="panel code-block">
  <figcaption class="labelbar"><span id="install-caption">Install</span><button class="code-block-copy" type="button" aria-live="polite">Copy</button></figcaption>
  <pre tabindex="0" role="region" aria-labelledby="install-caption"><code>pnpm add null-kit</code></pre>
</figure>
<div class="panel code-block">
  <button class="code-block-copy" type="button" aria-live="polite">Copy</button>
  <pre tabindex="0" role="region" aria-label="Build command"><code>pnpm --filter null-kit run build</code></pre>
</div>
<script>
  document.addEventListener('click', (event) => {
    const button = event.target.closest('.code-block-copy')
    if (!button) return
    const code = button.closest('.code-block').querySelector('pre').textContent
    navigator.clipboard.writeText(code).then(
      () => { button.textContent = 'Copied' },
      () => { button.textContent = 'Copy failed' },
    )
  })
</script>
```

Keep the caption text in its own element and name the `<pre>` with it, so the button’s label doesn’t become part of the code region’s name. `aria-live="polite"` makes screen readers announce “Copied”. The clipboard is only available on HTTPS pages and `localhost`.

Frameworks that render Markdown code blocks, such as VitePress and Astro with Expressive Code, add their own copy buttons. Keep those, and use `.code-block-copy` for code blocks you write by hand.

## Syntax colors

null-kit doesn’t parse code. Use a highlighter to wrap tokens in markup, and null-kit colors them with its accents. This works on any highlighted block on the page, including Markdown code blocks your framework renders, so the `.code-block` wrapper is only needed for the panel frame and caption. Two highlighters work without extra CSS:

| Highlighter | Use it when | Output |
|---|---|---|
| [Shiki](https://shiki.style) | Recommended. You render on the server or at build time, as VitePress, Astro, and Next.js server components do. It uses VS Code grammars and ships no JavaScript to the browser | CSS variables, with its `css-variables` theme |
| [highlight.js](https://highlightjs.org) | You need to highlight in the browser, or already use it | `.hljs-*` classes |

Other highlighters, such as Prism or Starry Night, need a small stylesheet that maps their token classes to the `--code-block-*` variables below.

### Shiki

Create Shiki’s CSS-variables theme and render with it. null-kit defines every variable the theme reads. In Astro, set `markdown: { shikiConfig: { theme: 'css-variables' } }` instead.

```ts
import { codeToHtml, createCssVariablesTheme } from 'shiki'

const theme = createCssVariablesTheme()
const html = await codeToHtml(code, { lang: 'ts', theme })
// Optionally wrap the returned <pre> in <figure class="panel code-block">
```

```html demo
<figure class="panel code-block">
  <figcaption class="labelbar" id="shiki-caption">vitepress.config.ts</figcaption>
  <pre class="shiki css-variables" style="background-color:var(--shiki-background);color:var(--shiki-foreground)" tabindex="0" role="region" aria-labelledby="shiki-caption"><code><span class="line"><span style="color:var(--shiki-token-keyword)">import</span><span style="color:var(--shiki-foreground)"> { defineConfig } </span><span style="color:var(--shiki-token-keyword)">from</span><span style="color:var(--shiki-token-string-expression)"> 'vitepress'</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--shiki-token-comment)">// Highlighted at build time, so no JavaScript ships</span></span>
<span class="line"><span style="color:var(--shiki-token-keyword)">export</span><span style="color:var(--shiki-token-keyword)"> default</span><span style="color:var(--shiki-token-function)"> defineConfig</span><span style="color:var(--shiki-foreground)">({</span></span>
<span class="line"><span style="color:var(--shiki-foreground)">  title</span><span style="color:var(--shiki-token-keyword)">:</span><span style="color:var(--shiki-token-string-expression)"> 'null-kit'</span><span style="color:var(--shiki-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--shiki-foreground)">  base</span><span style="color:var(--shiki-token-keyword)">:</span><span style="color:var(--shiki-token-string-expression)"> '/null-kit/'</span><span style="color:var(--shiki-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--shiki-foreground)">  lastUpdated</span><span style="color:var(--shiki-token-keyword)">:</span><span style="color:var(--shiki-token-constant)"> true</span><span style="color:var(--shiki-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--shiki-foreground)">  outline</span><span style="color:var(--shiki-token-keyword)">:</span><span style="color:var(--shiki-foreground)"> [</span><span style="color:var(--shiki-token-constant)">2</span><span style="color:var(--shiki-token-punctuation)">,</span><span style="color:var(--shiki-token-constant)"> 3</span><span style="color:var(--shiki-foreground)">]</span><span style="color:var(--shiki-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--shiki-foreground)">})</span></span></code></pre>
</figure>
```

Shiki adds `tabindex="0"` to the `<pre>`. Add `role="region"` and a name, as in the example.

### highlight.js

Write plain code with a `language-*` class, load highlight.js, and call `hljs.highlightAll()` once. Don’t load a highlight.js theme stylesheet: null-kit provides the colors.

```html demo
<figure class="panel code-block">
  <figcaption class="labelbar" id="hljs-caption">vitepress.config.ts</figcaption>
  <pre tabindex="0" role="region" aria-labelledby="hljs-caption"><code class="language-typescript">import { defineConfig } from 'vitepress'

// Highlighted in the browser by the script below
export default defineConfig({
  title: 'null-kit',
  base: '/null-kit/',
  lastUpdated: true,
  outline: [2, 3],
})</code></pre>
</figure>
<script src="https://cdn.jsdelivr.net/npm/@highlightjs/cdn-assets@11.11.1/highlight.min.js" integrity="sha384-RH2xi4eIQ/gjtbs9fUXM68sLSi99C7ZWBRX1vDrVv6GQXRibxXLbwO2NGZB74MbU" crossorigin="anonymous"></script>
<script>hljs.highlightAll()</script>
```

To highlight on a server or at build time instead, call `hljs.highlight()` and put the returned HTML inside the `<code>`:

```js
import hljs from 'highlight.js/lib/core'
import typescript from 'highlight.js/lib/languages/typescript'

hljs.registerLanguage('typescript', typescript)
const html = hljs.highlight(code, { language: 'typescript' }).value
```

### Customize the colors

Override the variables on `:root`, on `.code-block`, or on any ancestor of a highlighted block:

```css
:root {
  --code-block-keyword: var(--acid);
  --code-block-function: var(--magenta);
}
```

| Variable | Default | Colors |
|---|---|---|
| `--code-block-bg` | `--concrete-800` | Code surface |
| `--code-block-fg` | `--concrete-0` | Plain text and names |
| `--code-block-keyword` | `--magenta` | Keywords and operators |
| `--code-block-string` | `--green` | Strings |
| `--code-block-function` | `--cyan` | Function names and links |
| `--code-block-constant` | `--amber` | Numbers, booleans, and constants |
| `--code-block-comment` | `--concrete-200` | Comments |
| `--code-block-punctuation` | `--concrete-100` | Punctuation |
| `--code-block-focus` | `--acid` | Keyboard focus outline |

If you lighten `--code-block-bg`, choose token colors that keep a 4.5:1 contrast with it.

| Class | Description |
|---|---|
| `.code-block` | Adds a dark monospace code surface and scrolling to a panel |
| `.code-block-copy` | Small copy button for the caption bar or the code’s top corner |
