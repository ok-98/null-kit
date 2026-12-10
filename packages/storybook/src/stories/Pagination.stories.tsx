import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Components/Pagination',
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => (
    <nav className="join" aria-label="Pagination">
      {[1, 2, 3, 4].map((n) => (
        <a key={n} className={n === 2 ? 'btn btn-active' : 'btn'} href="#" aria-current={n === 2 ? 'page' : undefined}>
          {n}
        </a>
      ))}
    </nav>
  ),
}

export const WithGap: Story = {
  render: () => (
    <nav className="join" aria-label="Pagination">
      <a className="btn btn-sm btn-disabled" aria-disabled="true" aria-label="Previous page">
        «
      </a>
      <a className="btn btn-sm btn-active" href="#" aria-current="page">
        1
      </a>
      <a className="btn btn-sm" href="#">
        2
      </a>
      <span className="btn btn-sm btn-disabled" aria-hidden="true">
        …
      </span>
      <a className="btn btn-sm" href="#">
        99
      </a>
      <a className="btn btn-sm" href="#" aria-label="Next page">
        »
      </a>
    </nav>
  ),
}
