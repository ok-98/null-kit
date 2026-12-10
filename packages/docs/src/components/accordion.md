# Accordion

Collapsible section on native `<details>` and `<summary>`. No JavaScript: the browser handles open, close and keyboard.

## Usage

```html demo
<details class="accordion">
  <summary>SYS.INFO // NODE STATUS</summary>
  <div class="accordion-content">All nodes operational.</div>
</details>

<details class="accordion" open>
  <summary>SYS.INFO // PROCESS LIST</summary>
  <div class="accordion-content">null-core: running · signal-daemon: idle</div>
</details>
```

The arrow turns when the section opens.

## Plus / minus

```html demo
<details class="accordion accordion-plus">
  <summary>CHAPTER 01 — INITIALIZATION</summary>
  <div class="accordion-content">Boot sequence and handshake.</div>
</details>
```

## Exclusive group

Give the `<details>` elements the same `name` so only one stays open:

```html demo
<details class="accordion" name="faq" open>
  <summary>Q01 // WHAT IS NULL-KIT</summary>
  <div class="accordion-content">A CSS-only component library.</div>
</details>
<details class="accordion" name="faq">
  <summary>Q02 // DOES IT NEED JAVASCRIPT</summary>
  <div class="accordion-content">No. Opening one of these closes the other.</div>
</details>
```

## Colors

```html demo
<details class="accordion accordion-primary">
  <summary>PRIMARY</summary>
  <div class="accordion-content">Hover the summary to see the fill.</div>
</details>
<details class="accordion accordion-secondary">
  <summary>SECONDARY</summary>
  <div class="accordion-content">Hover the summary to see the fill.</div>
</details>
<details class="accordion accordion-success">
  <summary>SUCCESS</summary>
  <div class="accordion-content">Hover the summary to see the fill.</div>
</details>
<details class="accordion accordion-warning">
  <summary>WARNING</summary>
  <div class="accordion-content">Hover the summary to see the fill.</div>
</details>
<details class="accordion accordion-error">
  <summary>ERROR</summary>
  <div class="accordion-content">Hover the summary to see the fill.</div>
</details>
<details class="accordion accordion-info">
  <summary>INFO</summary>
  <div class="accordion-content">Hover the summary to see the fill.</div>
</details>
```

## Classes

| Class | Description |
|---|---|
| `.accordion` | Container on `<details>`; styles its direct `<summary>` |
| `.accordion-content` | Body below the summary |
| `.accordion-plus` | + / − marker instead of the arrow |
| `.accordion-primary` `-secondary` `-success` `-warning` `-error` `-info` | Border color; summary fills with it on hover |
