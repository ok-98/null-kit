import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Components/Fieldset',
  tags: ['autodocs'],
} satisfies Meta

export default meta
type Story = StoryObj

export const Notifications: Story = {
  render: () => (
    <fieldset className="fieldset">
      <legend>Notifications</legend>
      <label><input className="checkbox" type="checkbox" name="deployments" defaultChecked /> Deployment alerts</label>
      <label><input className="checkbox" type="checkbox" name="weekly" /> Weekly summary</label>
    </fieldset>
  ),
}

export const Disabled: Story = {
  render: () => (
    <fieldset className="fieldset" disabled>
      <legend>Audio output</legend>
      <label>
        Volume
        <input className="range" type="range" min={0} max={100} defaultValue={60} />
      </label>
    </fieldset>
  ),
}
