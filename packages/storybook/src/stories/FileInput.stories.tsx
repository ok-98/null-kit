import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Components/File Input',
  tags: ['autodocs'],
} satisfies Meta

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => (
    <label>
      Import a CSV
      <input className="file-input" name="import" type="file" accept=".csv,text/csv" />
    </label>
  ),
}

export const Invalid: Story = {
  render: () => (
    <>
      <label htmlFor="storybook-invalid-file">Import a CSV</label>
      <input className="file-input" id="storybook-invalid-file" type="file" aria-invalid="true" aria-describedby="storybook-file-error" />
      <p id="storybook-file-error">Choose a CSV file to continue.</p>
    </>
  ),
}

export const Disabled: Story = {
  render: () => (
    <label>
      Attachments
      <input className="file-input" type="file" multiple disabled />
    </label>
  ),
}
