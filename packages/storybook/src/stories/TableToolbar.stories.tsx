import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'

const meta = {
  title: 'Components/Table Toolbar',
  tags: ['autodocs'],
} satisfies Meta

export default meta
type Story = StoryObj

const deployments = [
  { project: 'Console', environment: 'Production', status: 'Live' },
  { project: 'Docs', environment: 'Preview', status: 'Building' },
  { project: 'Gateway', environment: 'Production', status: 'Failed' },
  { project: 'Worker', environment: 'Preview', status: 'Live' },
]

const statuses = ['Live', 'Building', 'Failed']
const columns = [
  { key: 'project', label: 'Project' },
  { key: 'environment', label: 'Environment' },
] as const

type SortKey = typeof columns[number]['key']
type SortDirection = 'ascending' | 'descending'

function DeploymentTable() {
  const [query, setQuery] = useState('')
  const [environment, setEnvironment] = useState('')
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([])
  const [sort, setSort] = useState<{ key: SortKey; direction: SortDirection }>({ key: 'project', direction: 'ascending' })
  const search = query.trim().toLowerCase()

  const results = deployments
    .filter((deployment) => deployment.project.toLowerCase().includes(search)
      && (!environment || deployment.environment === environment)
      && (!selectedStatuses.length || selectedStatuses.includes(deployment.status)))
    .sort((a, b) => {
      const order = a[sort.key].localeCompare(b[sort.key])
      return sort.direction === 'ascending' ? order : -order
    })

  function resetFilters() {
    setQuery('')
    setEnvironment('')
    setSelectedStatuses([])
  }

  function sortBy(key: SortKey) {
    setSort((current) => ({
      key,
      direction: current.key === key && current.direction === 'ascending' ? 'descending' : 'ascending',
    }))
  }

  return (
    <div className="panel">
      <form className="table-toolbar" role="search" aria-label="Deployment filters" onSubmit={(event) => event.preventDefault()} onReset={resetFilters}>
        <div className="table-toolbar-controls">
          <label className="form-field">
            <span className="form-label">Search projects</span>
            <input className="input" type="search" name="query" value={query} onChange={(event) => setQuery(event.target.value)} />
          </label>
          <label className="form-field">
            <span className="form-label">Environment</span>
            <select className="select" name="environment" value={environment} onChange={(event) => setEnvironment(event.target.value)}>
              <option value="">All environments</option>
              <option>Production</option>
              <option>Preview</option>
            </select>
          </label>
          <fieldset className="form-field" style={{ flexBasis: '100%', border: 0, margin: 0, padding: 0 }}>
            <legend className="form-label">Status</legend>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {statuses.map((status) => (
                <label key={status} className="filter-chip">
                  <input
                    type="checkbox"
                    name="status"
                    value={status}
                    checked={selectedStatuses.includes(status)}
                    onChange={(event) => {
                      const checked = event.currentTarget.checked
                      setSelectedStatuses((current) => checked ? [...current, status] : current.filter((value) => value !== status))
                    }}
                  />
                  <span>{status}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <div className="table-toolbar-actions">
          <button className="btn" type="reset">Reset filters</button>
        </div>
      </form>

      <div style={{ overflowX: 'auto' }}>
        <table className="tbl" aria-label="Deployments">
          <thead>
            <tr>
              {columns.map(({ key, label }) => (
                <th scope="col" key={key} aria-sort={sort.key === key ? sort.direction : undefined}>
                  <button className="table-sort" type="button" onClick={() => sortBy(key)}><span>{label}</span></button>
                </th>
              ))}
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {results.map(({ project, environment, status }) => (
              <tr key={project}>
                <td>{project}</td>
                <td>{environment}</td>
                <td>{status}</td>
              </tr>
            ))}
            {results.length === 0 && (
              <tr>
                <td colSpan={3}>
                  <div className="empty-state">
                    <p className="empty-state-title" role="status">No matching deployments</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export const Deployments: Story = {
  render: () => <DeploymentTable />,
}
