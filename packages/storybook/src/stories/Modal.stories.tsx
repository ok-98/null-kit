import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'

const meta = {
  title: 'Components/Modal',
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta

export default meta
type Story = StoryObj

function ModalDemo({ danger = false }: { danger?: boolean }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button className="btn btn-primary" onClick={() => setOpen(true)}>
        OPEN MODAL
      </button>
      {open && (
        <div className="modal" style={{ display: 'flex' }}>
          <div className={`modal-box${danger ? ' modal-danger' : ''}`}>
            <div className="modal-title">
              {danger ? 'CONFIRM DESTRUCTION' : 'SYS.DIALOG // CONFIRM'}
            </div>
            <p style={{ margin: '16px 0', fontFamily: 'var(--font-mono)', fontSize: 13 }}>
              {danger
                ? 'This action is irreversible. All data will be purged.'
                : 'Confirm the operation to proceed.'}
            </p>
            <div className="modal-actions">
              <button className="btn btn-ghost" onClick={() => setOpen(false)}>
                CANCEL
              </button>
              <button
                className={`btn ${danger ? 'btn-danger' : 'btn-primary'}`}
                onClick={() => setOpen(false)}
              >
                {danger ? 'DESTROY' : 'CONFIRM'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export const Default: Story = {
  render: () => <ModalDemo />,
}

export const Danger: Story = {
  render: () => <ModalDemo danger />,
}
