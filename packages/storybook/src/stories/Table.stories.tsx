import type { Meta, StoryObj } from '@storybook/react'
import clsx from 'clsx'

const meta = {
  title: 'Components/Table',
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta

export default meta
type Story = StoryObj

const rows = [
  { id: 'SYS-001', name: 'AUTH.MODULE', status: 'live', uptime: '99.9%' },
  { id: 'SYS-002', name: 'DATA.PIPELINE', status: 'warn', uptime: '98.1%' },
  { id: 'SYS-003', name: 'CACHE.LAYER', status: 'err', uptime: '72.4%' },
  { id: 'SYS-004', name: 'QUEUE.WORKER', status: 'idle', uptime: '100%' },
  { id: 'SYS-005', name: 'SYNC.SERVICE', status: 'sync', uptime: '99.7%' },
]

export const Default: Story = {
  render: () => (
    <table className="tbl" style={{ width: 600 }}>
      <thead>
        <tr>
          <th>ID</th>
          <th>MODULE</th>
          <th>STATUS</th>
          <th>UPTIME</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.id}>
            <td><span className="cap">{row.id}</span></td>
            <td>{row.name}</td>
            <td><span className={clsx('badge', `badge-${row.status}`)}>{row.status.toUpperCase()}</span></td>
            <td>{row.uptime}</td>
          </tr>
        ))}
      </tbody>
    </table>
  ),
}
