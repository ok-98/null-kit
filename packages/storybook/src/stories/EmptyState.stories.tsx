import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Components/Empty State',
  tags: ['autodocs'],
} satisfies Meta

export default meta
type Story = StoryObj

export const WithAction: Story = {
  render: () => (
    <section className="panel empty-state">
      <span className="empty-state-icon" aria-hidden="true">+</span>
      <h2 className="empty-state-title">No form fields yet</h2>
      <p className="empty-state-desc">Start with a field for the information you need to collect.</p>
      <a className="btn btn-primary" href="./?path=/docs/components-form-field--docs" target="_parent">Browse form field examples</a>
    </section>
  ),
}

export const MessageOnly: Story = {
  render: () => (
    <section className="empty-state">
      <span className="empty-state-icon hatched" aria-hidden="true"></span>
      <h2 className="empty-state-title">No matching records</h2>
      <p className="empty-state-desc">Try a different search term or remove a filter.</p>
    </section>
  ),
}
