import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Components/Description List',
  tags: ['autodocs'],
} satisfies Meta

export default meta
type Story = StoryObj

function DeploymentDetails() {
  return (
    <dl className="description-list">
      <div>
        <dt>Environment</dt>
        <dd>Production</dd>
      </div>
      <div>
        <dt>Build ID</dt>
        <dd><code>sha256:4b825dc642cb6eb9a060e54bf8d69288fbee4904</code></dd>
      </div>
      <div>
        <dt>Regions</dt>
        <dd>Europe West</dd>
        <dd>North America East</dd>
      </div>
    </dl>
  )
}

export const Default: Story = {
  render: () => <DeploymentDetails />,
}

export const Narrow: Story = {
  render: () => <div style={{ maxInlineSize: '18rem' }}><DeploymentDetails /></div>,
}
