import type { Meta, StoryObj } from '@storybook/react'

import { DeploymentTable } from '../examples/DeploymentTable'

const meta = {
  title: 'Components/Table Toolbar',
  tags: ['autodocs'],
} satisfies Meta

export default meta
type Story = StoryObj

export const Deployments: Story = {
  render: () => <DeploymentTable />,
}
