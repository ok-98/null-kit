import type { Meta, StoryObj } from '@storybook/react'
import type { MouseEvent } from 'react'

const meta = {
  title: 'Components/Terminal Code Block',
  tags: ['autodocs'],
} satisfies Meta

export default meta
type Story = StoryObj

export const WithCaption: Story = {
  render: () => (
    <figure className="panel code-block" style={{ maxInlineSize: '24rem' }}>
      <figcaption className="labelbar" id="storybook-terminal-caption">Terminal</figcaption>
      <pre tabIndex={0} role="region" aria-labelledby="storybook-terminal-caption">
        <code>{'pnpm --filter null-kit run build\npnpm --filter @null-kit/docs run check:demos\npnpm --filter @null-kit/storybook run build-storybook --disable-telemetry'}</code>
      </pre>
    </figure>
  ),
}

// Markup as highlight.js produces it; Shiki's css-variables theme works the same way
export const SyntaxColors: Story = {
  render: () => (
    <figure className="panel code-block" style={{ maxInlineSize: '32rem' }}>
      <figcaption className="labelbar" id="storybook-syntax-caption">vitepress.config.ts</figcaption>
      <pre tabIndex={0} role="region" aria-labelledby="storybook-syntax-caption">
        <code className="hljs language-typescript">
          <span className="hljs-keyword">import</span>{' { defineConfig } '}<span className="hljs-keyword">from</span> <span className="hljs-string">{"'vitepress'"}</span>
          {'\n\n'}<span className="hljs-comment">{'// Highlighted on the server or in the browser'}</span>
          {'\n'}<span className="hljs-keyword">export</span> <span className="hljs-keyword">default</span> <span className="hljs-title function_">defineConfig</span>{'({\n  title: '}<span className="hljs-string">{"'null-kit'"}</span>
          {',\n  lastUpdated: '}<span className="hljs-literal">true</span>{',\n  outline: ['}<span className="hljs-number">2</span>{', '}<span className="hljs-number">3</span>{'],\n})'}
        </code>
      </pre>
    </figure>
  ),
}

function copyCode(event: MouseEvent<HTMLButtonElement>) {
  const button = event.currentTarget
  const code = button.closest('.code-block')?.querySelector('pre')?.textContent ?? ''
  navigator.clipboard.writeText(code).then(
    () => { button.textContent = 'Copied' },
    () => { button.textContent = 'Copy failed' },
  )
}

export const CopyButton: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: '1rem', maxInlineSize: '24rem' }}>
      <figure className="panel code-block">
        <figcaption className="labelbar">
          <span id="storybook-copy-caption">Install</span>
          <button className="code-block-copy" type="button" aria-live="polite" onClick={copyCode}>Copy</button>
        </figcaption>
        <pre tabIndex={0} role="region" aria-labelledby="storybook-copy-caption"><code>pnpm add null-kit</code></pre>
      </figure>
      <div className="panel code-block">
        <button className="code-block-copy" type="button" aria-live="polite" onClick={copyCode}>Copy</button>
        <pre tabIndex={0} role="region" aria-label="Build command"><code>pnpm --filter null-kit run build</code></pre>
      </div>
    </div>
  ),
}

export const WithoutCaption: Story = {
  render: () => (
    <div className="panel code-block">
      <pre tabIndex={0} role="region" aria-label="Test command"><code>pnpm --filter null-kit test</code></pre>
    </div>
  ),
}
