import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Components/Tooltip',
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => (
    <span className="tooltip" data-tip="COPY TO CLIPBOARD">
      <button className="btn btn-square" aria-label="Copy">
        ⧉
      </button>
    </span>
  ),
}

export const Placements: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 48, padding: '48px 96px' }}>
      {['top', 'bottom', 'left', 'right'].map((p) => (
        <span key={p} className={`tooltip tooltip-open tooltip-${p}`} data-tip={p.toUpperCase()}>
          <button className="btn">{p.toUpperCase()}</button>
        </span>
      ))}
    </div>
  ),
}

export const Colors: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, paddingTop: 48 }}>
      {['primary', 'secondary', 'accent', 'info', 'success', 'warning', 'error'].map((c) => (
        <span key={c} className={`tooltip tooltip-open tooltip-${c}`} data-tip={c.toUpperCase()}>
          <button className="btn">{c.slice(0, 1).toUpperCase()}</button>
        </span>
      ))}
    </div>
  ),
}
