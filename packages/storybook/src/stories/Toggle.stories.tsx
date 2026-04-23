import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Components/Toggle',
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => <input type="checkbox" className="toggle" />,
}

export const Checked: Story = {
  render: () => <input type="checkbox" className="toggle" defaultChecked />,
}

export const ErrorState: Story = {
  render: () => <input type="checkbox" className="toggle toggle-error" defaultChecked />,
}

export const SuccessState: Story = {
  render: () => <input type="checkbox" className="toggle toggle-success" defaultChecked />,
}

export const Disabled: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12 }}>
      <input type="checkbox" className="toggle" disabled />
      <input type="checkbox" className="toggle" disabled defaultChecked />
    </div>
  ),
}

export const InForm: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {[
        { label: 'DARK MODE', checked: true },
        { label: 'NOTIFICATIONS', checked: false },
        { label: 'AUTO-SYNC', checked: true },
      ].map(({ label, checked }) => (
        <label key={label} style={{ display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer', fontFamily: 'var(--font-mono)', fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          <input type="checkbox" className="toggle" defaultChecked={checked} />
          {label}
        </label>
      ))}
    </div>
  ),
}

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <input type="checkbox" className="toggle" />
      <input type="checkbox" className="toggle" defaultChecked />
      <input type="checkbox" className="toggle toggle-error" defaultChecked />
      <input type="checkbox" className="toggle toggle-success" defaultChecked />
    </div>
  ),
}
