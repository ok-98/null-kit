import type { Meta, StoryObj } from '@storybook/react'
import { useId, useRef } from 'react'

const meta = {
  title: 'Components/Drawer',
  tags: ['autodocs'],
} satisfies Meta

export default meta
type Story = StoryObj

function DrawerDemo({ end = false }: { end?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  return (
    <>
      <button className="btn btn-primary" type="button" onClick={() => dialog.current?.showModal()}>
        Open {end ? 'settings' : 'navigation'}
      </button>
      <dialog ref={dialog} className={end ? 'modal drawer drawer-end' : 'modal drawer'} aria-labelledby={titleId}>
        <form method="dialog" className="modal-backdrop">
          <button tabIndex={-1} aria-label="Close drawer" />
        </form>
        <div className="modal-box">
          <h2 className="modal-title" id={titleId}>{end ? 'Display settings' : 'Workspace'}</h2>
          <form method="dialog"><button className="btn" autoFocus>Close</button></form>
          {end ? (
            <label><input className="checkbox" type="checkbox" /> Compact layout</label>
          ) : (
            <nav className="menu" aria-label="Workspace">
              <ul role="list">
                <li><a href="#overview" aria-current="page">Overview</a></li>
                <li><a href="#deployments">Deployments</a></li>
              </ul>
            </nav>
          )}
        </div>
      </dialog>
    </>
  )
}

export const Start: Story = { render: () => <DrawerDemo /> }
export const End: Story = { render: () => <DrawerDemo end /> }
