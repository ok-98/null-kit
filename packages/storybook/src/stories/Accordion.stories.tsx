import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Components/Accordion',
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => (
    <details className="accordion" style={{ width: 480 }}>
      <summary className="accordion-title">SYS.INFO // NODE STATUS</summary>
      <div className="accordion-content">All nodes operational. Last sync: 03:41:22 UTC.</div>
    </details>
  ),
}

export const Open: Story = {
  render: () => (
    <details className="accordion" open style={{ width: 480 }}>
      <summary className="accordion-title">SYS.INFO // PROCESS LIST</summary>
      <div className="accordion-content">
        null-core: running · signal-daemon: idle · threat-scanner: active
      </div>
    </details>
  ),
}

export const JoinedGroup: Story = {
  render: () => (
    <div className="join join-vertical" style={{ width: 480 }}>
      <details className="accordion" name="accordion-group-name">
        <summary className="accordion-title">CHAPTER 01 — INITIALIZATION</summary>
        <div className="accordion-content">Boot sequence complete. All subsystems nominal.</div>
      </details>
      <details className="accordion" name="accordion-group-name">
        <summary className="accordion-title">CHAPTER 02 — SIGNAL ACQUISITION</summary>
        <div className="accordion-content">Signal locked on 3 of 4 channels.</div>
      </details>
      <details className="accordion" name="accordion-group-name" open>
        <summary className="accordion-title">CHAPTER 03 — EXECUTION</summary>
        <div className="accordion-content">
          Primary directive loaded. Awaiting final authorization.
        </div>
      </details>
    </div>
  ),
}

export const PlusMinus: Story = {
  render: () => (
    <div className="join join-vertical" style={{ width: 480 }}>
      <details className="accordion accordion-plus" name="accordion-group-name">
        <summary className="accordion-title">WHAT IS NULL//CORE?</summary>
        <div className="accordion-content">
          A brutalist CSS-only design system. No JS. No border radius.
        </div>
      </details>
      <details className="accordion accordion-plus" name="accordion-group-name" open>
        <summary className="accordion-title">WHY NO BORDER RADIUS?</summary>
        <div className="accordion-content">
          Hard edges signal precision. Null-kit communicates structure and authority.
        </div>
      </details>
      <details className="accordion accordion-plus" name="accordion-group-name">
        <summary className="accordion-title">HOW TO INSTALL?</summary>
        <div className="accordion-content">
          <code>pnpm add null-kit</code> then <code>{'@plugin "null-kit"'}</code> in your CSS.
        </div>
      </details>
    </div>
  ),
}

export const ColorVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: 480 }}>
      <details className="accordion accordion-primary">
        <summary className="accordion-title">PRIMARY — ACID</summary>
        <div className="accordion-content">Acid border. Theme-aware shadow in dark mode.</div>
      </details>
      <details className="accordion accordion-secondary">
        <summary className="accordion-title">SECONDARY — MAGENTA</summary>
        <div className="accordion-content">Magenta border. High-alert aesthetic.</div>
      </details>
      <details className="accordion accordion-info">
        <summary className="accordion-title">INFO — CYAN</summary>
        <div className="accordion-content">Terminal glow reference.</div>
      </details>
      <details className="accordion accordion-error">
        <summary className="accordion-title">ERROR — BLOOD</summary>
        <div className="accordion-content">Critical state indicator.</div>
      </details>
    </div>
  ),
}
