import type { Meta, StoryObj } from '@storybook/react'
import { expect, userEvent, within } from '@storybook/test'
import { type KeyboardEvent, useId, useState } from 'react'

const meta = {
  title: 'Components/Tabs',
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta

export default meta
type Story = StoryObj

const sections = [
  { title: 'Overview', content: 'System operational. All nodes are online.' },
  { title: 'Network', content: 'Three nodes are connected to the local network.' },
  { title: 'Storage', content: '64 GB of storage available.' },
]

function SectionNavigation({ boxed = false }: { boxed?: boolean }) {
  const id = useId()

  return (
    <div className="grid gap-4 w-96 max-w-full">
      <nav className={boxed ? 'tabs tabs-boxed' : 'tabs'} aria-label="System sections">
        {sections.map(({ title }, index) => (
          <a key={title} className="tab" href={`#${id}-section-${index}`}>{title}</a>
        ))}
      </nav>
      {sections.map(({ title, content }, index) => (
        <section key={title} className="panel p-4" id={`${id}-section-${index}`} tabIndex={-1}>
          <h2 className="font-bold">{title}</h2>
          <p>{content}</p>
        </section>
      ))}
    </div>
  )
}

function PanelTabs() {
  const id = useId()
  const [active, setActive] = useState(0)

  function moveFocus(event: KeyboardEvent<HTMLButtonElement>, current: number) {
    let next: number
    switch (event.key) {
      case 'ArrowRight':
        next = (current + 1) % sections.length
        break
      case 'ArrowLeft':
        next = (current + sections.length - 1) % sections.length
        break
      case 'Home':
        next = 0
        break
      case 'End':
        next = sections.length - 1
        break
      default:
        return
    }

    event.preventDefault()
    setActive(next)
    event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus()
  }

  return (
    <div className="w-96 max-w-full">
      <div className="tabs" role="tablist" aria-label="System details">
        {sections.map(({ title }, index) => (
          <button
            key={title}
            id={`${id}-tab-${index}`}
            type="button"
            className="tab"
            role="tab"
            aria-selected={index === active}
            aria-controls={`${id}-panel-${index}`}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={(event) => moveFocus(event, index)}
          >
            {title}
          </button>
        ))}
      </div>
      {sections.map(({ title, content }, index) => (
        <div
          key={title}
          className="panel border-t-0 p-4"
          id={`${id}-panel-${index}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${index}`}
          tabIndex={0}
          hidden={index !== active}
        >
          <p>{content}</p>
        </div>
      ))}
    </div>
  )
}

export const Default: Story = { render: () => <SectionNavigation /> }
export const BoxedVariant: Story = { render: () => <SectionNavigation boxed /> }

export const AllStates: Story = {
  render: () => (
    <div className="tabs" aria-label="Tab states">
      <button type="button" className="tab tab-active">Active</button>
      <button type="button" className="tab">Available</button>
      <button type="button" className="tab" disabled>Disabled</button>
    </div>
  ),
}

export const WithContent: Story = {
  render: () => <PanelTabs />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const overview = canvas.getByRole('tab', { name: 'Overview' })
    const network = canvas.getByRole('tab', { name: 'Network' })
    const storage = canvas.getByRole('tab', { name: 'Storage' })

    await userEvent.click(overview)
    await userEvent.keyboard('{ArrowRight}')
    await expect(network).toHaveFocus()
    await expect(canvas.getByRole('tabpanel', { name: 'Network' })).toBeVisible()

    await userEvent.keyboard('{End}')
    await expect(storage).toHaveAttribute('aria-selected', 'true')
    await userEvent.keyboard('{ArrowRight}')
    await expect(overview).toHaveFocus()
    await userEvent.keyboard('{ArrowLeft}{Home}')
    await expect(overview).toHaveAttribute('aria-selected', 'true')

    await userEvent.tab()
    await expect(canvas.getByRole('tabpanel', { name: 'Overview' })).toHaveFocus()
  },
}
