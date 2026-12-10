import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Components/Timeline',
  tags: ['autodocs'],
} satisfies Meta

export default meta
type Story = StoryObj

export const DeploymentHistory: Story = {
  render: () => (
    <ol className="timeline" role="list" aria-label="Deployment history">
      <li>
        <time className="timeline-time" dateTime="2026-03-10T09:00:00Z">09:00 UTC</time>
        <strong className="timeline-title">Build started</strong>
        <p>Building release 2.4.0 from main.</p>
      </li>
      <li>
        <time className="timeline-time" dateTime="2026-03-10T09:05:00Z">09:05 UTC</time>
        <strong className="timeline-title">Checks passed</strong>
      </li>
      <li>
        <time className="timeline-time" dateTime="2026-03-10T09:08:00Z">09:08 UTC</time>
        <strong className="timeline-title">Release deployed</strong>
        <p>Production is serving 2.4.0.</p>
      </li>
    </ol>
  ),
}
