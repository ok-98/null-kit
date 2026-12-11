import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Components/Rating',
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta

export default meta
type Story = StoryObj

function RatingInputs({ name, defaultValue, color, size, disabled }: {
  name: string
  defaultValue?: number
  color?: string
  size?: string
  disabled?: boolean
}) {
  const cls = ['rating', color && `rating-${color}`, size && `rating-${size}`].filter(Boolean).join(' ')
  return (
    <div className={cls} role="radiogroup" aria-label="Signal quality">
      {[5, 4, 3, 2, 1].map((v) => (
        <input
          key={v}
          type="radio"
          name={name}
          className="rating-item"
          value={v}
          aria-label={`${v} of 5`}
          defaultChecked={v === defaultValue}
          disabled={disabled}
        />
      ))}
    </div>
  )
}

export const Default: Story = {
  render: () => <RatingInputs name="s-default" defaultValue={3} />,
}

export const Empty: Story = {
  render: () => <RatingInputs name="s-empty" />,
}

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <RatingInputs name="s-xs" size="xs" defaultValue={3} />
      <RatingInputs name="s-sm" size="sm" defaultValue={3} />
      <RatingInputs name="s-md" defaultValue={3} />
      <RatingInputs name="s-lg" size="lg" defaultValue={3} />
      <RatingInputs name="s-xl" size="xl" defaultValue={3} />
    </div>
  ),
}

export const Colors: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <RatingInputs name="c-primary"   color="primary"   defaultValue={3} />
      <RatingInputs name="c-secondary" color="secondary" defaultValue={3} />
      <RatingInputs name="c-success"   color="success"   defaultValue={3} />
      <RatingInputs name="c-error"     color="error"     defaultValue={3} />
      <RatingInputs name="c-info"      color="info"      defaultValue={3} />
      <RatingInputs name="c-warning"   color="warning"   defaultValue={3} />
    </div>
  ),
}

export const Disabled: Story = {
  render: () => <RatingInputs name="s-disabled" defaultValue={3} disabled />,
}
