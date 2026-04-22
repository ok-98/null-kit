import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Components/Avatar',
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta

export default meta
type Story = StoryObj

const Placeholder = ({ size = 48 }: { size?: number }) => (
  <div
    style={{
      width: size,
      height: size,
      background: 'var(--concrete-400)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: size * 0.4,
      fontFamily: 'var(--font-mono)',
      color: 'var(--acid)',
    }}
  >
    NX
  </div>
)

export const Default: Story = {
  render: () => (
    <div className="avatar">
      <Placeholder />
    </div>
  ),
}

export const Ring: Story = {
  render: () => (
    <div className="avatar avatar-ring">
      <Placeholder />
    </div>
  ),
}

export const Online: Story = {
  render: () => (
    <div className="avatar avatar-online">
      <Placeholder />
    </div>
  ),
}

export const Offline: Story = {
  render: () => (
    <div className="avatar avatar-offline">
      <Placeholder />
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'flex-end' }}>
      <div className="avatar avatar-xs"><Placeholder size={24} /></div>
      <div className="avatar avatar-sm"><Placeholder size={32} /></div>
      <div className="avatar avatar-md"><Placeholder size={48} /></div>
      <div className="avatar avatar-lg"><Placeholder size={64} /></div>
      <div className="avatar avatar-xl"><Placeholder size={80} /></div>
    </div>
  ),
}

export const Group: Story = {
  render: () => (
    <div className="avatar-group">
      <div className="avatar avatar-md"><Placeholder size={48} /></div>
      <div className="avatar avatar-md"><Placeholder size={48} /></div>
      <div className="avatar avatar-md"><Placeholder size={48} /></div>
    </div>
  ),
}
