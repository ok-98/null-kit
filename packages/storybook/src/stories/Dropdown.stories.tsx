import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Components/Dropdown',
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => (
    <>
      <button className="btn" popoverTarget="dd-default" style={{ anchorName: '--dd-default' } as React.CSSProperties}>
        MENU ▾
      </button>
      <ul id="dd-default" popover="auto" className="dropdown-content" style={{ positionAnchor: '--dd-default' } as React.CSSProperties} role="list">
        <li><a href="#">PROFILE</a></li>
        <li><a href="#">SETTINGS</a></li>
        <li><a href="#">HELP</a></li>
        <hr className="dropdown-divider" />
        <li><a href="#">LOGOUT</a></li>
      </ul>
    </>
  ),
}

export const AlignEnd: Story = {
  render: () => (
    <>
      <button className="btn btn-primary" popoverTarget="dd-end" style={{ anchorName: '--dd-end' } as React.CSSProperties}>
        ACTIONS ▾
      </button>
      <ul id="dd-end" popover="auto" className="dropdown-content dropdown-end" style={{ positionAnchor: '--dd-end' } as React.CSSProperties} role="list">
        <li><a href="#">EDIT</a></li>
        <li><a href="#">DUPLICATE</a></li>
        <hr className="dropdown-divider" />
        <li><button>DELETE</button></li>
      </ul>
    </>
  ),
}

export const OpenAbove: Story = {
  render: () => (
    <div style={{ marginTop: 120 }}>
      <button className="btn" popoverTarget="dd-top" style={{ anchorName: '--dd-top' } as React.CSSProperties}>
        OPEN UP ▴
      </button>
      <ul id="dd-top" popover="auto" className="dropdown-content dropdown-top" style={{ positionAnchor: '--dd-top' } as React.CSSProperties} role="list">
        <li><a href="#">ITEM ONE</a></li>
        <li><a href="#">ITEM TWO</a></li>
        <li><a href="#">ITEM THREE</a></li>
      </ul>
    </div>
  ),
}

export const WithActiveItem: Story = {
  render: () => (
    <>
      <button className="btn btn-inv" popoverTarget="dd-active" style={{ anchorName: '--dd-active' } as React.CSSProperties}>
        SELECT THEME ▾
      </button>
      <ul id="dd-active" popover="auto" className="dropdown-content" style={{ positionAnchor: '--dd-active' } as React.CSSProperties} role="list">
        <li><a href="#" className="dropdown-item-active">DARK</a></li>
        <li><a href="#">LIGHT</a></li>
        <li><a href="#">SYSTEM</a></li>
      </ul>
    </>
  ),
}

export const CardContext: Story = {
  render: () => (
    <div className="panel" style={{ width: 320, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, textTransform: 'uppercase' }}>NODE-07</span>
      <button className="btn btn-sm btn-ghost btn-square" popoverTarget="dd-card" style={{ anchorName: '--dd-card' } as React.CSSProperties}>
        ⋮
      </button>
      <ul id="dd-card" popover="auto" className="dropdown-content dropdown-end" style={{ positionAnchor: '--dd-card' } as React.CSSProperties} role="list">
        <li><a href="#">INSPECT</a></li>
        <li><a href="#">RESTART</a></li>
        <hr className="dropdown-divider" />
        <li><button>TERMINATE</button></li>
      </ul>
    </div>
  ),
}
