import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Components/Stat',
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => (
    <div className="stats">
      <div className="stat">
        <div className="stat-title">TOTAL NODES</div>
        <div className="stat-value">4,200</div>
        <div className="stat-desc">↑ 12% from last cycle</div>
      </div>
    </div>
  ),
}

export const Multiple: Story = {
  render: () => (
    <div className="stats">
      <div className="stat">
        <div className="stat-title">TOTAL NODES</div>
        <div className="stat-value">4,200</div>
        <div className="stat-desc">↑ 12% from last cycle</div>
      </div>
      <div className="stat">
        <div className="stat-title">SIGNAL STRENGTH</div>
        <div className="stat-value">98.4%</div>
        <div className="stat-desc">All channels nominal</div>
      </div>
      <div className="stat">
        <div className="stat-title">ACTIVE THREATS</div>
        <div className="stat-value stat-value-error">7</div>
        <div className="stat-desc">↑ 3 new anomalies</div>
      </div>
    </div>
  ),
}

export const WithFigures: Story = {
  render: () => (
    <div className="stats">
      <div className="stat">
        <div className="stat-figure" style={{ color: 'var(--acid)' }}>◈</div>
        <div className="stat-title">UPTIME</div>
        <div className="stat-value stat-value-primary">99.9%</div>
        <div className="stat-desc">Last 30 days</div>
      </div>
      <div className="stat">
        <div className="stat-figure" style={{ color: 'var(--magenta)' }}>⬡</div>
        <div className="stat-title">ENTROPY INDEX</div>
        <div className="stat-value stat-value-secondary">0.42</div>
        <div className="stat-desc">Within safe bounds</div>
      </div>
    </div>
  ),
}

export const Vertical: Story = {
  render: () => (
    <div className="stats stats-vertical" style={{ width: 280 }}>
      <div className="stat">
        <div className="stat-title">MEMORY USAGE</div>
        <div className="stat-value">72%</div>
        <div className="stat-desc">14.4 GB / 20 GB</div>
      </div>
      <div className="stat">
        <div className="stat-title">CPU LOAD</div>
        <div className="stat-value stat-value-warning">84%</div>
        <div className="stat-desc">Sustained high load</div>
      </div>
      <div className="stat">
        <div className="stat-title">DISK I/O</div>
        <div className="stat-value stat-value-success">LOW</div>
        <div className="stat-desc">340 MB/s write</div>
      </div>
    </div>
  ),
}

export const ValueColors: Story = {
  render: () => (
    <div className="stats">
      <div className="stat">
        <div className="stat-title">PRIMARY</div>
        <div className="stat-value stat-value-primary">ACiD</div>
      </div>
      <div className="stat">
        <div className="stat-title">SECONDARY</div>
        <div className="stat-value stat-value-secondary">MAG</div>
      </div>
      <div className="stat">
        <div className="stat-title">SUCCESS</div>
        <div className="stat-value stat-value-success">OK</div>
      </div>
      <div className="stat">
        <div className="stat-title">ERROR</div>
        <div className="stat-value stat-value-error">ERR</div>
      </div>
      <div className="stat">
        <div className="stat-title">INFO</div>
        <div className="stat-value stat-value-info">SYS</div>
      </div>
      <div className="stat">
        <div className="stat-title">WARNING</div>
        <div className="stat-value stat-value-warning">WARN</div>
      </div>
    </div>
  ),
}

export const Slab: Story = {
  render: () => (
    <div className="stats stats-slab">
      <div className="stat">
        <div className="stat-title">UPTIME</div>
        <div className="stat-value stat-value-primary">99.9%</div>
        <div className="stat-desc">Hard offset shadow</div>
      </div>
      <div className="stat">
        <div className="stat-title">REQUESTS</div>
        <div className="stat-value">1.2M</div>
        <div className="stat-desc">Last 24h</div>
      </div>
    </div>
  ),
}

export const Inv: Story = {
  render: () => (
    <div className="stats stats-inv">
      <div className="stat">
        <div className="stat-title">NULL STATE</div>
        <div className="stat-value">∅</div>
        <div className="stat-desc">Signal inverted</div>
      </div>
      <div className="stat">
        <div className="stat-title">ENTROPY</div>
        <div className="stat-value">MAX</div>
        <div className="stat-desc">Threshold exceeded</div>
      </div>
    </div>
  ),
}
