import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Components/Checkbox',
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => <input type="checkbox" className="checkbox" />,
}

export const Checked: Story = {
  render: () => <input type="checkbox" className="checkbox" defaultChecked />,
}

export const ErrorState: Story = {
  render: () => <input type="checkbox" className="checkbox checkbox-error" defaultChecked />,
}

export const SuccessState: Story = {
  render: () => <input type="checkbox" className="checkbox checkbox-success" defaultChecked />,
}

export const Disabled: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12 }}>
      <input type="checkbox" className="checkbox" disabled />
      <input type="checkbox" className="checkbox" disabled defaultChecked />
    </div>
  ),
}

export const InForm: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', fontFamily: 'var(--font-mono)', fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
        <input type="checkbox" className="checkbox" />
        ENABLE LOGGING
      </label>
      <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', fontFamily: 'var(--font-mono)', fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
        <input type="checkbox" className="checkbox" defaultChecked />
        DARK MODE
      </label>
      <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', fontFamily: 'var(--font-mono)', fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.08em', opacity: 0.4 }}>
        <input type="checkbox" className="checkbox" disabled />
        RESTRICTED
      </label>
    </div>
  ),
}

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <input type="checkbox" className="checkbox" />
      <input type="checkbox" className="checkbox" defaultChecked />
      <input type="checkbox" className="checkbox checkbox-error" defaultChecked />
      <input type="checkbox" className="checkbox checkbox-success" defaultChecked />
    </div>
  ),
}
