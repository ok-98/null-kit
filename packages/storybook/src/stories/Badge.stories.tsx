import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Components/Badge',
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta

export default meta
type Story = StoryObj

// ---- Semantic variants ----

export const Success: Story = {
  render: () => <span className="badge badge-success"><span className="badge-dot" />SUCCESS</span>,
}

export const Secondary: Story = {
  render: () => <span className="badge badge-secondary"><span className="badge-dot" />SECONDARY</span>,
}

export const Error: Story = {
  render: () => <span className="badge badge-error"><span className="badge-dot" />ERROR</span>,
}

export const Warning: Story = {
  render: () => <span className="badge badge-warning"><span className="badge-dot" />WARNING</span>,
}

export const Info: Story = {
  render: () => <span className="badge badge-info"><span className="badge-dot" />INFO</span>,
}

// ---- Status variants (system/ops naming) ----

export const Live: Story = {
  render: () => <span className="badge badge-live"><span className="badge-dot" />LIVE</span>,
}

export const Warn: Story = {
  render: () => <span className="badge badge-warn"><span className="badge-dot" />WARN</span>,
}

export const Err: Story = {
  render: () => <span className="badge badge-err"><span className="badge-dot" />ERR</span>,
}

export const Off: Story = {
  render: () => <span className="badge badge-off"><span className="badge-dot" />OFF</span>,
}

export const Idle: Story = {
  render: () => <span className="badge badge-idle"><span className="badge-dot" />IDLE</span>,
}

export const Sync: Story = {
  render: () => <span className="badge badge-sync"><span className="badge-dot" />SYNC</span>,
}

export const AllSemantic: Story = {
  name: 'All — Semantic',
  render: () => (
    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
      <span className="badge badge-success"><span className="badge-dot" />SUCCESS</span>
      <span className="badge badge-secondary"><span className="badge-dot" />SECONDARY</span>
      <span className="badge badge-error"><span className="badge-dot" />ERROR</span>
      <span className="badge badge-warning"><span className="badge-dot" />WARNING</span>
      <span className="badge badge-info"><span className="badge-dot" />INFO</span>
    </div>
  ),
}

export const AllStatus: Story = {
  name: 'All — Status',
  render: () => (
    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
      <span className="badge badge-live"><span className="badge-dot" />LIVE</span>
      <span className="badge badge-warn"><span className="badge-dot" />WARN</span>
      <span className="badge badge-err"><span className="badge-dot" />ERR</span>
      <span className="badge badge-off"><span className="badge-dot" />OFF</span>
      <span className="badge badge-idle"><span className="badge-dot" />IDLE</span>
      <span className="badge badge-sync"><span className="badge-dot" />SYNC</span>
    </div>
  ),
}

export const InTable: Story = {
  name: 'In context (table cell)',
  render: () => (
    <table className="tbl">
      <thead><tr><th>MODULE</th><th>STATUS</th></tr></thead>
      <tbody>
        <tr><td>AUTH.MODULE</td><td><span className="badge badge-live"><span className="badge-dot" />LIVE</span></td></tr>
        <tr><td>CACHE.LAYER</td><td><span className="badge badge-warn"><span className="badge-dot" />WARN</span></td></tr>
        <tr><td>QUEUE.WORKER</td><td><span className="badge badge-err"><span className="badge-dot" />ERR</span></td></tr>
        <tr><td>SYNC.SERVICE</td><td><span className="badge badge-off"><span className="badge-dot" />OFF</span></td></tr>
      </tbody>
    </table>
  ),
}
