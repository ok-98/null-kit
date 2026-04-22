import type { Meta, StoryObj } from '@storybook/react'
import clsx from 'clsx'

const meta = {
  title: 'Components/Alert',
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
} satisfies Meta

export default meta
type Story = StoryObj

// Alert: 3-column grid — [48px icon | 1fr body | 48px close]
const AlertDemo = ({
  variant,
  icon,
  title,
  desc,
  noClose = false,
}: {
  variant: string
  icon: string
  title: string
  desc: string
  noClose?: boolean
}) => (
  <div
    role="alert"
    className={clsx('alert', variant)}
    style={{ width: 480, ...(noClose ? { gridTemplateColumns: '48px 1fr' } : {}) }}
  >
    <div className="alert-icon">{icon}</div>
    <div className="alert-body">
      <span className="alert-title">{title}</span>
      <span className="alert-desc">{desc}</span>
    </div>
    {!noClose && <button className="alert-close" aria-label="Close">✕</button>}
  </div>
)

export const Success: Story = {
  render: () => (
    <AlertDemo variant="alert-success" icon="✓" title="System Online" desc="All modules nominal — uptime 99.9%" />
  ),
}

export const Warning: Story = {
  render: () => (
    <AlertDemo variant="alert-warning" icon="!" title="Degraded Performance" desc="Cache layer latency elevated — monitoring" />
  ),
}

export const Error: Story = {
  render: () => (
    <AlertDemo variant="alert-error" icon="✕" title="Critical Failure" desc="AUTH.MODULE unreachable — immediate action required" />
  ),
}

export const Info: Story = {
  render: () => (
    <AlertDemo variant="alert-info" icon="i" title="Scheduled Maintenance" desc="System downtime window: 03:00–04:00 UTC" />
  ),
}

export const Secondary: Story = {
  render: () => (
    <AlertDemo variant="alert-secondary" icon="◈" title="Action Required" desc="Confirm deployment to proceed — this cannot be undone" />
  ),
}

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: 480 }}>
      <AlertDemo variant="alert-success"   icon="✓" title="System Online"         desc="All modules nominal" />
      <AlertDemo variant="alert-warning"   icon="!" title="Degraded Performance"  desc="Cache latency elevated" />
      <AlertDemo variant="alert-error"     icon="✕" title="Critical Failure"      desc="AUTH.MODULE unreachable" />
      <AlertDemo variant="alert-info"      icon="i" title="Maintenance Window"    desc="Downtime 03:00–04:00 UTC" />
      <AlertDemo variant="alert-secondary" icon="◈" title="Action Required"       desc="Confirm to proceed" />
    </div>
  ),
}

export const NoClose: Story = {
  name: 'Without close button',
  render: () => (
    <AlertDemo variant="alert-success" icon="✓" title="Deploy Complete" desc="v0.2.0 live in production" noClose />
  ),
}
