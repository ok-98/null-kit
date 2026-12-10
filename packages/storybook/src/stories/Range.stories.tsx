import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Components/Range',
  tags: ['autodocs'],
} satisfies Meta

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => (
    <label>
      Volume
      <input className="range" type="range" name="volume" min={0} max={100} step={5} defaultValue={60} />
    </label>
  ),
}

export const Disabled: Story = {
  render: () => (
    <label>
      Monitor output
      <input className="range" type="range" min={0} max={100} defaultValue={40} disabled />
    </label>
  ),
}
