import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Components/Keyboard Shortcuts',
  tags: ['autodocs'],
} satisfies Meta

export default meta
type Story = StoryObj

export const Combination: Story = {
  render: () => <p>Press <kbd className="kbd">Ctrl</kbd> + <kbd className="kbd">K</kbd> to search.</p>,
}

export const SingleKey: Story = {
  render: () => <p>Press <kbd className="kbd">Esc</kbd> to close.</p>,
}
