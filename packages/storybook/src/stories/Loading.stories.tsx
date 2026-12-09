import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Components/Loading',
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta

export default meta
type Story = StoryObj

export const Spin: Story = {
  render: () => <span className="loading loading-spin" />,
}

export const Ring: Story = {
  render: () => <span className="loading loading-ring" />,
}

export const Pulse: Story = {
  render: () => <span className="loading loading-pulse" />,
}

export const Dots: Story = {
  render: () => <span className="loading loading-dots" />,
}

export const Bars: Story = {
  render: () => <span className="loading loading-bars" />,
}

export const Scan: Story = {
  render: () => <span className="loading loading-scan" />,
}

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
      <span className="loading loading-spin loading-xs" />
      <span className="loading loading-spin loading-sm" />
      <span className="loading loading-spin" />
      <span className="loading loading-spin loading-lg" />
      <span className="loading loading-spin loading-xl" />
    </div>
  ),
}

export const Colors: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
      <span className="loading loading-spin loading-lg text-acid" />
      <span className="loading loading-spin loading-lg text-cyan" />
      <span className="loading loading-spin loading-lg text-magenta" />
      <span className="loading loading-spin loading-lg text-amber" />
      <span className="loading loading-spin loading-lg text-blood" />
    </div>
  ),
}

export const AllTypes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
      <span className="loading loading-spin loading-lg text-acid" />
      <span className="loading loading-ring loading-lg text-acid" />
      <span className="loading loading-pulse loading-lg text-acid" />
      <span className="loading loading-dots loading-lg text-acid" />
      <span className="loading loading-bars loading-lg text-acid" />
      <span className="loading loading-scan loading-lg text-acid" />
    </div>
  ),
}

export const InButton: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12 }}>
      <button className="btn btn-primary" disabled>
        <span className="loading loading-spin loading-sm" aria-hidden="true" />
        LOADING
      </button>
      <button className="btn" disabled>
        <span className="loading loading-dots loading-sm" aria-hidden="true" />
        SYNCING
      </button>
    </div>
  ),
}

export const InPanel: Story = {
  render: () => (
    <div className="panel" style={{ width: 280, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, padding: '2rem' }}>
      <span className="loading loading-scan loading-xl text-acid" aria-hidden="true" />
      <p role="status" style={{ fontFamily: 'var(--font-mono)', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em', margin: 0 }}>
        SCANNING NETWORK...
      </p>
    </div>
  ),
}
