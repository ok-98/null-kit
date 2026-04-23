import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Components/Tabs',
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => (
    <div className="tabs">
      <a className="tab tab-active">OVERVIEW</a>
      <a className="tab">METRICS</a>
      <a className="tab">LOGS</a>
    </div>
  ),
}

export const BoxedVariant: Story = {
  render: () => (
    <div className="tabs tabs-boxed">
      <a className="tab tab-active">OVERVIEW</a>
      <a className="tab">METRICS</a>
      <a className="tab">LOGS</a>
    </div>
  ),
}

export const AllStates: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
      <div>
        <div className="tabs">
          <a className="tab tab-active">ACTIVE</a>
          <a className="tab">DEFAULT</a>
          <a className="tab" style={{ opacity: 0.4, pointerEvents: 'none' }}>DISABLED</a>
        </div>
      </div>
      <div>
        <div className="tabs tabs-boxed">
          <a className="tab tab-active">ACTIVE</a>
          <a className="tab">DEFAULT</a>
          <a className="tab" style={{ opacity: 0.4, pointerEvents: 'none' }}>DISABLED</a>
        </div>
      </div>
    </div>
  ),
}

export const WithContent: Story = {
  render: () => (
    <div style={{ width: 400 }}>
      <div className="tabs">
        <a className="tab tab-active">SYSTEM</a>
        <a className="tab">NETWORK</a>
        <a className="tab">STORAGE</a>
      </div>
      <div className="panel" style={{ marginTop: 0, borderTop: 'none' }}>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 13, margin: 0 }}>
          SYSTEM STATUS: NOMINAL // UPTIME 99.97%
        </p>
      </div>
    </div>
  ),
}
