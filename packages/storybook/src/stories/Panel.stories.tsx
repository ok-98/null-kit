import type { Meta, StoryObj } from '@storybook/react'
import clsx from 'clsx'

const meta = {
  title: 'Components/Panel',
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta

export default meta
type Story = StoryObj

// ---- Panel variants ----

export const Default: Story = {
  render: () => (
    <div className="panel" style={{ padding: 24, width: 320 }}>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: 13, margin: 0 }}>Panel content. Solid border, base background.</p>
    </div>
  ),
}

export const Inv: Story = {
  render: () => (
    <div className="panel panel-inv" style={{ padding: 24, width: 320 }}>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: 13, margin: 0 }}>Inverted panel. High contrast.</p>
    </div>
  ),
}

export const SlabSm: Story = {
  name: 'Slab shadow SM',
  render: () => (
    <div className="panel panel-slab-sm" style={{ padding: 24, width: 320 }}>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: 13, margin: 0 }}>4px slab shadow.</p>
    </div>
  ),
}

export const Slab: Story = {
  name: 'Slab shadow',
  render: () => (
    <div className="panel panel-slab" style={{ padding: 24, width: 320 }}>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: 13, margin: 0 }}>8px slab shadow.</p>
    </div>
  ),
}

export const SlabLg: Story = {
  name: 'Slab shadow LG',
  render: () => (
    <div className="panel panel-slab-lg" style={{ padding: 24, width: 320 }}>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: 13, margin: 0 }}>14px slab shadow.</p>
    </div>
  ),
}

// ---- Labelbar variants ----

const PanelWithLabelbar = ({ labelClass, label }: { labelClass: string; label: string }) => (
  <div className="panel" style={{ width: 320 }}>
    <div className={clsx('labelbar', labelClass)}>{label}</div>
    <div style={{ padding: 16, fontFamily: 'var(--font-mono)', fontSize: 13 }}>
      Panel content below labelbar.
    </div>
  </div>
)

export const Labelbar: Story = {
  render: () => <PanelWithLabelbar labelClass="" label="SYS.MODULE // STATUS" />,
}

export const LabelbarSuccess: Story = {
  name: 'Labelbar — success',
  render: () => <PanelWithLabelbar labelClass="labelbar-success" label="LIVE // NOMINAL" />,
}

export const LabelbarAcid: Story = {
  name: 'Labelbar — acid',
  render: () => <PanelWithLabelbar labelClass="labelbar-acid" label="LIVE // MONITORING" />,
}

export const LabelbarSecondary: Story = {
  name: 'Labelbar — secondary',
  render: () => <PanelWithLabelbar labelClass="labelbar-secondary" label="ACTION // REQUIRED" />,
}

export const LabelbarMag: Story = {
  name: 'Labelbar — mag',
  render: () => <PanelWithLabelbar labelClass="labelbar-mag" label="MAGENTA // ZONE" />,
}

export const LabelbarError: Story = {
  name: 'Labelbar — error',
  render: () => <PanelWithLabelbar labelClass="labelbar-error" label="CRITICAL // FAILURE" />,
}

export const LabelbarWarn: Story = {
  name: 'Labelbar — warn',
  render: () => <PanelWithLabelbar labelClass="labelbar-warn" label="CAUTION // ELEVATED" />,
}

export const LabelbarInfo: Story = {
  name: 'Labelbar — info',
  render: () => <PanelWithLabelbar labelClass="labelbar-info" label="INFO // MAINTENANCE" />,
}

export const AllLabelbars: Story = {
  name: 'All labelbars',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <PanelWithLabelbar labelClass="" label="DEFAULT" />
      <PanelWithLabelbar labelClass="labelbar-success" label="SUCCESS" />
      <PanelWithLabelbar labelClass="labelbar-secondary" label="SECONDARY" />
      <PanelWithLabelbar labelClass="labelbar-error" label="ERROR" />
      <PanelWithLabelbar labelClass="labelbar-warn" label="WARN" />
      <PanelWithLabelbar labelClass="labelbar-info" label="INFO" />
    </div>
  ),
}
