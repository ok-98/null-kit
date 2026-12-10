# Select

Apply `.select` to a native `<select>` for theme-aware styling. The browser
provides the picker, keyboard navigation, required-field validation, and disabled
behavior. Options and option groups retain their native presentation.

## Notification settings

Give each select a visible label. Connect any help text with `aria-describedby`.
Use an empty initial option with `required` when users must make a choice.

```html demo
<form class="panel" method="post">
  <h2>Notification settings</h2>
  <div>
    <label class="cap" for="frequency">Email frequency (required)</label>
    <select class="select" id="frequency" name="frequency" aria-describedby="frequency-help" required>
      <option value="" selected disabled>Choose a frequency</option>
      <option value="daily">Daily</option>
      <option value="weekly">Weekly</option>
      <option value="never">Never</option>
    </select>
    <p id="frequency-help">Choose how often to receive activity summaries.</p>
  </div>
  <div>
    <label class="cap" for="channel">Delivery channel</label>
    <select class="select" id="channel" name="channel" aria-describedby="channel-help" disabled>
      <option value="email">Email</option>
    </select>
    <p id="channel-help">Your workspace sets the delivery channel.</p>
  </div>
  <button class="btn btn-primary" type="submit">Save settings</button>
</form>
```

Set the form's `action` to your settings endpoint. Disabled controls are
excluded from the submitted form data.

## Validation errors

The error border appears after native validation marks a field as invalid.
For application or server errors, set `aria-invalid="true"` and reference the
visible error message from `aria-describedby`. The `.select-error` class is
also available for applying the same border color.

```html demo
<label class="cap" for="timezone">Time zone</label>
<select class="select" id="timezone" name="timezone" aria-invalid="true" aria-describedby="timezone-error">
  <option value="" selected>Choose a time zone</option>
  <option value="utc">UTC</option>
</select>
<p id="timezone-error">Choose a supported time zone.</p>
```

With the class instead of the attribute:

```html demo
<label class="cap" for="region">Region</label>
<select class="select select-error" id="region" name="region">
  <option>EU-NORTH</option>
  <option>US-EAST</option>
</select>
```
