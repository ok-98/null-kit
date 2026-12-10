import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Components/Menu',
  tags: ['autodocs'],
} satisfies Meta

export default meta
type Story = StoryObj

export const Sidebar: Story = {
  render: () => (
    <nav className="menu" aria-label="Workspace navigation" style={{ maxInlineSize: '20rem' }}>
      <h2 className="menu-title">Workspace</h2>
      <ul role="list">
        <li><a href="#overview" aria-current="page">Overview</a></li>
        <li><a href="#deployments">Deployments</a></li>
        <li><a href="#activity">Activity</a></li>
      </ul>
      <h2 className="menu-title">Settings</h2>
      <ul role="list">
        <li><a href="#members">Members</a></li>
        <li><a href="#notifications">Notifications</a></li>
      </ul>
    </nav>
  ),
}
