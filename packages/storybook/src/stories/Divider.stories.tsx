import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Components/Divider',
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => (
    <div style={{ width: 480 }}>
      <div className="divider" />
    </div>
  ),
}

export const WithLabel: Story = {
  render: () => (
    <div style={{ width: 480 }}>
      <div className="divider">SECTOR BOUNDARY</div>
    </div>
  ),
}

export const Positions: Story = {
  render: () => (
    <div style={{ width: 480, display: 'flex', flexDirection: 'column' }}>
      <div className="divider">CENTER</div>
      <div className="divider divider-start">START</div>
      <div className="divider divider-end">END</div>
    </div>
  ),
}

export const Colors: Story = {
  render: () => (
    <div style={{ width: 480, display: 'flex', flexDirection: 'column' }}>
      <div className="divider divider-primary">PRIMARY</div>
      <div className="divider divider-secondary">SECONDARY</div>
      <div className="divider divider-success">SUCCESS</div>
      <div className="divider divider-error">ERROR</div>
      <div className="divider divider-info">INFO</div>
      <div className="divider divider-warning">WARNING</div>
    </div>
  ),
}

export const Vertical: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'stretch', height: 120 }}>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-mono)', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
        LEFT
      </div>
      <div className="divider divider-vertical" />
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-mono)', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
        RIGHT
      </div>
      <div className="divider divider-vertical">OR</div>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-mono)', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
        ALT
      </div>
    </div>
  ),
}
