import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Components/FAB',
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta

export default meta
type Story = StoryObj

const staticFab = { position: 'relative' as const, bottom: 'unset', right: 'unset' }

export const Default: Story = {
  render: () => <button className="fab" style={staticFab}>+</button>,
}

export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
      <button className="fab" style={staticFab}>+</button>
      <button className="fab fab-secondary" style={staticFab}>✦</button>
      <button className="fab fab-success" style={staticFab}>✓</button>
      <button className="fab fab-error" style={staticFab}>✕</button>
      <button className="fab fab-inv" style={staticFab}>⊕</button>
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'flex-end' }}>
      <button className="fab fab-sm" style={staticFab}>+</button>
      <button className="fab" style={staticFab}>+</button>
      <button className="fab fab-lg" style={staticFab}>+</button>
    </div>
  ),
}

export const SpeedDial: Story = {
  parameters: { layout: 'padded' },
  render: () => (
    <div style={{ minHeight: 240, display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-end' }}>
      <div className="fab-group" style={{ position: 'relative', bottom: 'unset', right: 'unset' }}>
        <button className="fab">+</button>
        <div className="fab-actions">
          <button className="fab-item fab-secondary">✦</button>
          <button className="fab-item fab-success">✓</button>
          <button className="fab-item fab-error">✕</button>
        </div>
      </div>
    </div>
  ),
}

export const SpeedDialInv: Story = {
  name: 'Speed Dial — Inv trigger',
  parameters: { layout: 'padded' },
  render: () => (
    <div style={{ minHeight: 240, display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-end' }}>
      <div className="fab-group" style={{ position: 'relative', bottom: 'unset', right: 'unset' }}>
        <button className="fab fab-inv">⊕</button>
        <div className="fab-actions">
          <button className="fab-item">A</button>
          <button className="fab-item">B</button>
          <button className="fab-item">C</button>
        </div>
      </div>
    </div>
  ),
}
