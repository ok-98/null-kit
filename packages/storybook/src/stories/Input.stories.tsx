import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Components/Input',
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => (
    <div style={{ width: 320 }}>
      <input className="input" type="text" placeholder="ENTER VALUE..." />
    </div>
  ),
}

export const Error: Story = {
  render: () => (
    <div style={{ width: 320 }}>
      <input className="input input-err" type="text" defaultValue="invalid@" />
    </div>
  ),
}

export const Disabled: Story = {
  render: () => (
    <div style={{ width: 320 }}>
      <input className="input" type="text" placeholder="DISABLED" disabled />
    </div>
  ),
}

export const Textarea: Story = {
  render: () => (
    <div style={{ width: 320 }}>
      <textarea
        className="input"
        rows={4}
        placeholder="MULTILINE INPUT..."
      />
    </div>
  ),
}

export const WithLabel: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 320 }}>
      <span className="cap">CALLSIGN</span>
      <input className="input" type="text" placeholder="ENTER CALLSIGN..." />
    </div>
  ),
}

export const WithErrorLabel: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 320 }}>
      <span className="cap">ACCESS KEY</span>
      <input className="input input-err" type="text" defaultValue="bad-key-123" />
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--magenta)' }}>
        INVALID FORMAT — expected 32-char hex
      </span>
    </div>
  ),
}

export const FormGroup: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: 320 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <span className="cap">USERNAME</span>
        <input className="input" type="text" placeholder="NULL_USER" />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <span className="cap">PASSWORD</span>
        <input className="input" type="password" placeholder="••••••••••••" />
      </div>
      <button className="btn btn-primary">AUTHENTICATE</button>
    </div>
  ),
}
