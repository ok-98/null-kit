import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Components/Form Field',
  tags: ['autodocs'],
} satisfies Meta

export default meta
type Story = StoryObj

export const TextInput: Story = {
  render: () => (
    <div className="form-field">
      <label className="form-label" htmlFor="story-workspace-slug">Workspace slug</label>
      <input className="input" type="text" id="story-workspace-slug" aria-describedby="story-slug-hint" />
      <p className="form-hint" id="story-slug-hint">Use lowercase letters, numbers, and hyphens.</p>
    </div>
  ),
}

export const InvalidFileInput: Story = {
  render: () => (
    <div className="form-field">
      <label className="form-label" htmlFor="story-import-records">Import records</label>
      <input className="file-input" type="file" id="story-import-records" aria-invalid="true" aria-describedby="story-import-error" />
      <p className="form-error" id="story-import-error">Choose a CSV file to continue.</p>
    </div>
  ),
}

export const RangeInput: Story = {
  render: () => (
    <div className="form-field">
      <label className="form-label" htmlFor="story-monitor-volume">Monitor volume</label>
      <input className="range" type="range" id="story-monitor-volume" min={0} max={100} defaultValue={60} aria-describedby="story-volume-hint" />
      <p className="form-hint" id="story-volume-hint">Sets the volume for the monitor output.</p>
    </div>
  ),
}
