import type { Meta, StoryObj } from '@storybook/react'
import { useRef } from 'react'
import clsx from 'clsx'

const meta = {
  title: 'Components/Modal',
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta

export default meta
type Story = StoryObj

function ModalDemo({ danger = false }: { danger?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null)
  return (
    <>
      <button
        className={clsx('btn', danger ? 'btn-error' : 'btn-primary')}
        onClick={() => ref.current?.showModal()}
      >
        OPEN MODAL
      </button>
      <dialog ref={ref} className={clsx('modal', { 'modal-error': danger })}>
        <div className="modal-box">
          <div className="modal-title">
            {danger ? 'CONFIRM DESTRUCTION' : 'SYS.DIALOG // CONFIRM'}
          </div>
          <p style={{ margin: '16px 0', fontFamily: 'var(--font-mono)', fontSize: 13 }}>
            {danger
              ? 'This action is irreversible. All data will be purged.'
              : 'Confirm the operation to proceed.'}
          </p>
          <div className="modal-actions">
            <button className="btn btn-ghost" onClick={() => ref.current?.close()}>
              CANCEL
            </button>
            <button
              className={clsx('btn', danger ? 'btn-error' : 'btn-primary')}
              onClick={() => ref.current?.close()}
            >
              {danger ? 'DESTROY' : 'CONFIRM'}
            </button>
          </div>
        </div>
      </dialog>
    </>
  )
}

export const Default: Story = { render: () => <ModalDemo /> }
export const Danger: Story = { render: () => <ModalDemo danger /> }
