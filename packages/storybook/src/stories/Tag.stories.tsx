import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Components/Tag',
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta

export default meta
type Story = StoryObj

// ---- Color-named variants ----

export const Default: Story = {
  render: () => <span className="tag">NULL//CORE</span>,
}

export const Inv: Story = {
  render: () => <span className="tag tag-inv">INVERSE</span>,
}

export const Acid: Story = {
  render: () => <span className="tag tag-acid">ACID</span>,
}

export const Mag: Story = {
  render: () => <span className="tag tag-mag">MAGENTA</span>,
}

export const Cap: Story = {
  render: () => <span className="cap">CAP LABEL</span>,
}

// ---- Semantic palette variants ----

export const Success: Story = {
  render: () => <span className="tag tag-success">SUCCESS</span>,
}

export const Secondary: Story = {
  render: () => <span className="tag tag-secondary">SECONDARY</span>,
}

export const Error: Story = {
  render: () => <span className="tag tag-error">ERROR</span>,
}

export const Warn: Story = {
  render: () => <span className="tag tag-warn">WARN</span>,
}

export const Info: Story = {
  render: () => <span className="tag tag-info">INFO</span>,
}

export const AllColorVariants: Story = {
  name: 'All — Color',
  render: () => (
    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
      <span className="tag">DEFAULT</span>
      <span className="tag tag-inv">INV</span>
      <span className="tag tag-acid">ACID</span>
      <span className="tag tag-mag">MAG</span>
    </div>
  ),
}

export const AllSemanticVariants: Story = {
  name: 'All — Semantic',
  render: () => (
    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
      <span className="tag tag-success">SUCCESS</span>
      <span className="tag tag-secondary">SECONDARY</span>
      <span className="tag tag-error">ERROR</span>
      <span className="tag tag-warn">WARN</span>
      <span className="tag tag-info">INFO</span>
    </div>
  ),
}
