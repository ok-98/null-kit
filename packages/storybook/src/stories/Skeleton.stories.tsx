import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Components/Skeleton',
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: 400 }}>
      <span className="skeleton" style={{ width: '100%', height: 160 }} />
      <span className="skeleton" style={{ width: '60%', height: 20 }} />
      <span className="skeleton" style={{ width: '100%', height: 14 }} />
      <span className="skeleton" style={{ width: '90%', height: 14 }} />
      <span className="skeleton" style={{ width: '75%', height: 14 }} />
    </div>
  ),
}

export const Pulse: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: 400 }}>
      <span className="skeleton skeleton-pulse" style={{ width: '100%', height: 160 }} />
      <span className="skeleton skeleton-pulse" style={{ width: '55%', height: 20 }} />
      <span className="skeleton skeleton-pulse" style={{ width: '100%', height: 14 }} />
      <span className="skeleton skeleton-pulse" style={{ width: '80%', height: 14 }} />
    </div>
  ),
}

export const CardComposite: Story = {
  render: () => (
    <div className="panel" style={{ width: 280, padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span className="skeleton" style={{ width: 48, height: 48, flexShrink: 0 }} />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <span className="skeleton" style={{ width: '80%', height: 14 }} />
          <span className="skeleton" style={{ width: '55%', height: 11 }} />
        </div>
      </div>
      <span className="skeleton" style={{ width: '100%', height: 80 }} />
      <div style={{ display: 'flex', gap: 8 }}>
        <span className="skeleton" style={{ width: 80, height: 34 }} />
        <span className="skeleton" style={{ width: 80, height: 34 }} />
      </div>
    </div>
  ),
}

export const StatComposite: Story = {
  render: () => (
    <div className="panel" style={{ width: 220, padding: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
      <span className="skeleton" style={{ width: '50%', height: 11 }} />
      <span className="skeleton" style={{ width: '70%', height: 40 }} />
      <span className="skeleton" style={{ width: '65%', height: 11 }} />
    </div>
  ),
}
