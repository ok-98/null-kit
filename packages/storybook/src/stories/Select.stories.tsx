import type { Meta, StoryObj } from '@storybook/react'
import { expect, userEvent, within } from '@storybook/test'
import { useId, useState } from 'react'

const meta = {
  title: 'Components/Select',
  tags: ['autodocs'],
} satisfies Meta

export default meta
type Story = StoryObj

function Settings() {
  const id = useId()
  const [saved, setSaved] = useState(false)

  return (
    <form
      className="panel grid w-96 max-w-full gap-4 p-5"
      onChange={() => setSaved(false)}
      onSubmit={(event) => {
        event.preventDefault()
        setSaved(true)
      }}
    >
      <h2 className="font-bold">Notification settings</h2>
      <div className="grid gap-2">
        <label className="cap" htmlFor={`${id}-frequency`}>Email frequency (required)</label>
        <select
          className="select"
          id={`${id}-frequency`}
          name="frequency"
          aria-describedby={`${id}-help`}
          defaultValue=""
          required
        >
          <option value="" disabled>Choose a frequency</option>
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
          <option value="never">Never</option>
        </select>
        <p id={`${id}-help`}>Choose how often to receive activity summaries.</p>
      </div>
      <div className="grid gap-2">
        <label className="cap" htmlFor={`${id}-channel`}>Delivery channel</label>
        <select
          className="select"
          id={`${id}-channel`}
          name="channel"
          aria-describedby={`${id}-channel-help`}
          defaultValue="email"
          disabled
        >
          <option value="email">Email</option>
        </select>
        <p id={`${id}-channel-help`}>Your workspace sets the delivery channel.</p>
      </div>
      <button className="btn btn-primary" type="submit">Save settings</button>
      <p role="status">{saved ? 'Settings applied for this preview.' : ''}</p>
    </form>
  )
}

export const SettingsForm: Story = {
  render: () => <Settings />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const frequency = canvas.getByRole('combobox', { name: 'Email frequency (required)' })
    const save = canvas.getByRole('button', { name: 'Save settings' })

    await userEvent.click(save)
    await expect(frequency).toBeInvalid()
    await expect(canvas.getByRole('combobox', { name: 'Delivery channel' })).toBeDisabled()

    await userEvent.selectOptions(frequency, 'weekly')
    await userEvent.click(save)
    await expect(canvas.getByRole('status')).toHaveTextContent('Settings applied for this preview.')
  },
}

function InvalidSelect() {
  const id = useId()

  return (
    <div className="grid w-80 max-w-full gap-2">
      <label className="cap" htmlFor={id}>Time zone</label>
      <select className="select" id={id} aria-invalid="true" aria-describedby={`${id}-error`} defaultValue="">
        <option value="" disabled>Choose a time zone</option>
        <option value="utc">UTC</option>
        <option value="local">Local time</option>
      </select>
      <p id={`${id}-error`}>Choose a supported time zone.</p>
    </div>
  )
}

export const Invalid: Story = { render: () => <InvalidSelect /> }
