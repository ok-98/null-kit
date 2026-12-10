import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Components/Navbar',
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
} satisfies Meta

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => (
    <nav className="navbar">
      <div className="navbar-start">
        <strong>NULL//CORE</strong>
      </div>
      <div className="navbar-center">
        <a className="btn btn-ghost btn-sm" href="#">DOCS</a>
        <a className="btn btn-ghost btn-sm" href="#">LOGS</a>
      </div>
      <div className="navbar-end">
        <button className="btn btn-primary btn-sm">DEPLOY</button>
      </div>
    </nav>
  ),
}

export const Inverted: Story = {
  render: () => (
    <nav className="navbar navbar-inv">
      <div className="navbar-start">INVERTED</div>
      <div className="navbar-end">
        <span className="badge badge-live">LIVE</span>
      </div>
    </nav>
  ),
}

export const Primary: Story = {
  render: () => (
    <nav className="navbar navbar-primary">
      <div className="navbar-start">PRIMARY</div>
      <div className="navbar-end">v0.2</div>
    </nav>
  ),
}
