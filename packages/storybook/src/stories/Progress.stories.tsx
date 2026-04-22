import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Components/Progress',
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => <progress className="progress" value={60} max={100} style={{ width: 320 }} />,
}

export const Secondary: Story = {
  render: () => (
    <progress className="progress progress-secondary" value={75} max={100} style={{ width: 320 }} />
  ),
}

export const Success: Story = {
  render: () => (
    <progress className="progress progress-success" value={72} max={100} style={{ width: 320 }} />
  ),
}

export const Error: Story = {
  render: () => (
    <progress className="progress progress-error" value={95} max={100} style={{ width: 320 }} />
  ),
}

export const Warning: Story = {
  render: () => (
    <progress className="progress progress-warning" value={50} max={100} style={{ width: 320 }} />
  ),
}

export const Info: Story = {
  render: () => (
    <progress className="progress progress-info" value={40} max={100} style={{ width: 320 }} />
  ),
}

export const Full: Story = {
  render: () => <progress className="progress" value={100} max={100} style={{ width: 320 }} />,
}

export const Indeterminate: Story = {
  render: () => <progress className="progress" style={{ width: 320 }} />,
}

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: 320 }}>
      {[
        { label: 'DEFAULT', cls: '', value: 60 },
        { label: 'SECONDARY', cls: 'progress-secondary', value: 75 },
        { label: 'SUCCESS', cls: 'progress-success', value: 72 },
        { label: 'ERROR', cls: 'progress-error', value: 95 },
        { label: 'WARNING', cls: 'progress-warning', value: 50 },
        { label: 'INFO', cls: 'progress-info', value: 40 },
      ].map(({ label, cls, value }) => (
        <div key={label}>
          <p className="cap" style={{ marginBottom: 6 }}>{label} {value}%</p>
          <progress className={`progress ${cls}`.trim()} value={value} max={100} style={{ width: 320 }} />
        </div>
      ))}
      <div>
        <p className="cap" style={{ marginBottom: 6 }}>INDETERMINATE</p>
        <progress className="progress" style={{ width: 320 }} />
      </div>
    </div>
  ),
}
