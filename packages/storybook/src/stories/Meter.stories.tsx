import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Components/Meter',
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => (
    <div className="meter" style={{ width: 320 }}>
      <div className="meter-fill" style={{ width: '60%' }} />
    </div>
  ),
}

export const Mag: Story = {
  render: () => (
    <div className="meter meter-mag" style={{ width: 320 }}>
      <div className="meter-fill" style={{ width: '75%' }} />
    </div>
  ),
}

export const Full: Story = {
  render: () => (
    <div className="meter" style={{ width: 320 }}>
      <div className="meter-fill" style={{ width: '100%' }} />
    </div>
  ),
}

export const Critical: Story = {
  render: () => (
    <div className="meter meter-mag" style={{ width: 320 }}>
      <div className="meter-fill" style={{ width: '95%' }} />
    </div>
  ),
}

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: 320 }}>
      <div>
        <span className="cap" style={{ display: 'block', marginBottom: 6 }}>CAPACITY 60%</span>
        <div className="meter"><div className="meter-fill" style={{ width: '60%' }} /></div>
      </div>
      <div>
        <span className="cap" style={{ display: 'block', marginBottom: 6 }}>DANGER 95%</span>
        <div className="meter meter-mag"><div className="meter-fill" style={{ width: '95%' }} /></div>
      </div>
    </div>
  ),
}
