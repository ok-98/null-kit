import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Components/Steps',
  tags: ['autodocs'],
} satisfies Meta

export default meta
type Story = StoryObj

function SetupSteps({ vertical = false }: { vertical?: boolean }) {
  return (
    <ol className={vertical ? 'steps steps-vertical' : 'steps'} role="list" aria-label="Project setup">
      <li className="step step-complete">
        <span className="step-marker" role="img" aria-label="Complete">✓</span>
        <span>Account</span>
      </li>
      <li className="step" aria-current="step">
        <span className="step-marker" aria-hidden="true">2</span>
        <span>Configure workspace</span>
      </li>
      <li className="step">
        <span className="step-marker" aria-hidden="true">3</span>
        <span>Review</span>
      </li>
    </ol>
  )
}

export const Horizontal: Story = {
  render: () => <SetupSteps />,
}

export const Vertical: Story = {
  render: () => <SetupSteps vertical />,
}
