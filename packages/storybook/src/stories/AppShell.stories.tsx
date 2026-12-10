import type { Meta, StoryObj } from '@storybook/react'
import { useId, useRef } from 'react'

import { DeploymentTable } from '../examples/DeploymentTable'

const meta = {
  title: 'Components/App Shell',
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
} satisfies Meta

export default meta
type Story = StoryObj

function WorkspaceNavigation({ mainId, historyId, onNavigate }: {
  mainId: string
  historyId: string
  onNavigate?: () => void
}) {
  return (
    <nav className="menu" aria-label="Workspace">
      <ul role="list">
        <li><a href={`#${mainId}`} aria-current="page" onClick={onNavigate}>Deployments</a></li>
        <li><a href={`#${historyId}`} onClick={onNavigate}>History</a></li>
      </ul>
    </nav>
  )
}

function DeploymentDashboard() {
  const mainId = useId()
  const historyId = useId()
  const drawer = useRef<HTMLDialogElement>(null)

  return (
    <div className="app-shell">
      <a className="skip-link" href={`#${mainId}`}>Skip to main content</a>
      <header className="navbar app-shell-header">
        <button className="btn btn-sm app-shell-menu-toggle" type="button" onClick={() => drawer.current?.showModal()}>
          Menu
        </button>
        <strong>Release Console</strong>
      </header>
      <aside className="app-shell-sidebar">
        <WorkspaceNavigation mainId={mainId} historyId={historyId} />
      </aside>
      <main className="app-shell-main" id={mainId} tabIndex={-1} style={{ display: 'grid', alignContent: 'start', gap: '1.5rem' }}>
        <header className="page-header">
          <div className="page-header-content">
            <nav aria-label="Breadcrumb">
              <ol className="breadcrumb" role="list">
                <li>Workspace</li>
                <li aria-current="page">Deployments</li>
              </ol>
            </nav>
            <h1 className="page-header-title">Deployments</h1>
          </div>
          <div className="page-header-actions">
            <a className="btn" href={`#${historyId}`}>Deployment history</a>
          </div>
        </header>
        <DeploymentTable />
        <section id={historyId} tabIndex={-1}>
          <h2 style={{ marginBlockEnd: '0.75rem', fontSize: '1.125rem', fontWeight: 700 }}>Deployment history</h2>
          <ol className="timeline" role="list">
            <li>
              <time className="timeline-time" dateTime="2026-03-10T09:00:00Z">09:00 UTC</time>
              <strong className="timeline-title">Console deployed to production</strong>
            </li>
            <li>
              <time className="timeline-time" dateTime="2026-03-10T09:05:00Z">09:05 UTC</time>
              <strong className="timeline-title">Docs preview build started</strong>
            </li>
          </ol>
        </section>
      </main>
      <dialog className="modal drawer" ref={drawer} aria-label="Workspace navigation">
        <form className="modal-backdrop" method="dialog">
          <button aria-label="Close navigation" tabIndex={-1} />
        </form>
        <div className="modal-box">
          <form method="dialog"><button className="btn" autoFocus>Close</button></form>
          <WorkspaceNavigation mainId={mainId} historyId={historyId} onNavigate={() => drawer.current?.close()} />
        </div>
      </dialog>
    </div>
  )
}

export const DeploymentDashboardExample: Story = {
  name: 'Deployment dashboard',
  render: () => <DeploymentDashboard />,
}
