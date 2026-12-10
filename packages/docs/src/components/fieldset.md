# Fieldset

Group related form controls using a native `<fieldset>` and give the group a name with its first child, a `<legend>`.

```html demo
<fieldset class="fieldset">
  <legend>Notifications</legend>
  <label><input class="checkbox" type="checkbox" name="deployments" checked> Deployment alerts</label>
  <label><input class="checkbox" type="checkbox" name="weekly"> Weekly summary</label>
</fieldset>
```

Set `disabled` on the fieldset to disable its controls as a group.

```html demo
<fieldset class="fieldset" disabled>
  <legend>Audio output</legend>
  <label>
    Volume
    <input class="range" type="range" name="volume" min="0" max="100" value="60">
  </label>
</fieldset>
```

| Class | Description |
|---|---|
| `.fieldset` | Bordered form group with a styled legend and spacing between controls |
