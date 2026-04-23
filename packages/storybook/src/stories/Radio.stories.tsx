import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Components/Radio',
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => <input type="radio" className="radio" name="demo-default" />,
}

export const Checked: Story = {
  render: () => <input type="radio" className="radio" name="demo-checked" defaultChecked />,
}

export const Disabled: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12 }}>
      <input type="radio" className="radio" name="demo-disabled" disabled />
      <input type="radio" className="radio" name="demo-disabled" disabled defaultChecked />
    </div>
  ),
}

export const Group: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {['OPTION ALPHA', 'OPTION BETA', 'OPTION GAMMA'].map((label, i) => (
        <label key={label} style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', fontFamily: 'var(--font-mono)', fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          <input type="radio" className="radio" name="demo-group" defaultChecked={i === 0} />
          {label}
        </label>
      ))}
    </div>
  ),
}

export const ErrorState: Story = {
  render: () => <input type="radio" className="radio radio-error" name="demo-error" defaultChecked />,
}

export const SuccessState: Story = {
  render: () => <input type="radio" className="radio radio-success" name="demo-success" defaultChecked />,
}
