import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Components/Breadcrumb',
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => (
    <ol className="breadcrumb">
      <li><a href="#">ROOT</a></li>
      <li><a href="#">SYSTEMS</a></li>
      <li><a href="#">NETWORK</a></li>
    </ol>
  ),
}

export const SingleItem: Story = {
  render: () => (
    <ol className="breadcrumb">
      <li><a href="#">ROOT</a></li>
    </ol>
  ),
}

export const WithLinks: Story = {
  render: () => (
    <ol className="breadcrumb">
      <li><a href="#">HOME</a></li>
      <li><a href="#">DOCS</a></li>
      <li><a href="#">COMPONENTS</a></li>
    </ol>
  ),
}

export const Long: Story = {
  render: () => (
    <ol className="breadcrumb">
      <li><a href="#">ROOT</a></li>
      <li><a href="#">CLUSTER</a></li>
      <li><a href="#">NODE-07</a></li>
      <li><a href="#">PROCESS</a></li>
      <li><a href="#">THREAD-4A</a></li>
    </ol>
  ),
}
