import type { Meta, StoryObj } from '@storybook/react'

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

export const WithoutCaption: Story = {
  render: () => (
    <div className="panel code-block">
      <pre tabIndex={0} role="region" aria-label="Test command"><code>pnpm --filter null-kit test</code></pre>
    </div>
  ),
}
