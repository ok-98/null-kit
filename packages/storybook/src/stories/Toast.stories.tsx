import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Components/Toast',
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
} satisfies Meta

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => (
    <div className="toast" role="status">
      <div className="alert alert-info">NEW MESSAGE</div>
      <div className="alert alert-success">FILE SAVED</div>
    </div>
  ),
}

export const TopCenter: Story = {
  render: () => (
    <div className="toast toast-top toast-center" role="alert">
      <div className="alert alert-error">CONNECTION LOST</div>
    </div>
  ),
}
