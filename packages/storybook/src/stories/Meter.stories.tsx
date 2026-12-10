import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Components/Meter',
  tags: ['autodocs'],
} satisfies Meta

export default meta
type Story = StoryObj

export const Thresholds: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: '1rem' }}>
      {[40, 78, 96].map((value) => (
        <label key={value}>
          Storage used · {value} GB of 100 GB
          <meter className="meter" min={0} max={100} low={65} high={90} optimum={0} value={value}>{value}%</meter>
        </label>
      ))}
    </div>
  ),
}
