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

export const Success: Story = {
  render: () => (
    <div style={{ width: 320 }}>
      <input className="input input-success" type="text" defaultValue="valid-handle" />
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
      <textarea className="input" rows={4} placeholder="MULTILINE INPUT..." />
    </div>
  ),
}

export const WithLabel: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 320 }}>
      <label className="cap" htmlFor="callsign">CALLSIGN</label>
      <input id="callsign" className="input" type="text" placeholder="ENTER CALLSIGN..." />
    </div>
  ),
}

export const WithErrorLabel: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 320 }}>
      <label className="cap" htmlFor="access-key">ACCESS KEY</label>
      <input id="access-key" className="input input-err" type="text" defaultValue="bad-key-123" />
      <small style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--magenta)' }}>
        INVALID FORMAT — expected 32-char hex
      </small>
    </div>
  ),
}

export const WithSuccessLabel: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 320 }}>
      <label className="cap" htmlFor="verified-key">ACCESS KEY</label>
      <input id="verified-key" className="input input-success" type="text" defaultValue="a3f8d2e1b7c94f0512ab" />
      <small style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--green)' }}>
        VALID — format confirmed
      </small>
    </div>
  ),
}

export const FormGroup: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: 320 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <label className="cap" htmlFor="username">USERNAME</label>
        <input id="username" className="input" type="text" placeholder="NULL_USER" />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <label className="cap" htmlFor="password">PASSWORD</label>
        <input id="password" className="input" type="password" placeholder="••••••••••••" />
      </div>
      <button className="btn btn-primary">AUTHENTICATE</button>
    </div>
  ),
}
