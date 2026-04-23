import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Components/Button',
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => <button className="btn">EXECUTE</button>,
}

export const Primary: Story = {
  render: () => <button className="btn btn-primary">PRIMARY</button>,
}

export const Success: Story = {
  render: () => <button className="btn btn-success">SUCCESS</button>,
}

export const Secondary: Story = {
  render: () => <button className="btn btn-secondary">SECONDARY</button>,
}

export const Error: Story = {
  render: () => <button className="btn btn-error">ERROR</button>,
}

export const Warn: Story = {
  render: () => <button className="btn btn-warn">WARNING</button>,
}

export const Info: Story = {
  render: () => <button className="btn btn-info">INFO</button>,
}

export const Ghost: Story = {
  render: () => <button className="btn btn-ghost">GHOST</button>,
}

export const Inv: Story = {
  render: () => <button className="btn btn-inv">INVERSE</button>,
}

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <button className="btn btn-sm btn-primary">SM</button>
      <button className="btn btn-primary">DEFAULT</button>
      <button className="btn btn-lg btn-primary">LG</button>
    </div>
  ),
}

export const Disabled: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12 }}>
      <button className="btn" disabled>DEFAULT</button>
      <button className="btn btn-primary" disabled>PRIMARY</button>
      <button className="btn btn-error" disabled>ERROR</button>
    </div>
  ),
}

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', maxWidth: 520 }}>
      <button className="btn">DEFAULT</button>
      <button className="btn btn-primary">PRIMARY</button>
      <button className="btn btn-success">SUCCESS</button>
      <button className="btn btn-secondary">SECONDARY</button>
      <button className="btn btn-error">ERROR</button>
      <button className="btn btn-warn">WARN</button>
      <button className="btn btn-info">INFO</button>
      <button className="btn btn-ghost">GHOST</button>
      <button className="btn btn-inv">INV</button>
      <button className="btn btn-link">LINK</button>
    </div>
  ),
}

export const Link: Story = {
  render: () => <button className="btn btn-link">OPEN DOCS</button>,
}

export const Wide: Story = {
  render: () => <button className="btn btn-primary btn-wide">WIDE</button>,
}

export const Block: Story = {
  render: () => (
    <div style={{ width: 320 }}>
      <button className="btn btn-primary btn-block">FULL WIDTH</button>
    </div>
  ),
}

export const Square: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
      <button className="btn btn-square btn-sm">×</button>
      <button className="btn btn-square">×</button>
      <button className="btn btn-square btn-lg">×</button>
    </div>
  ),
}
