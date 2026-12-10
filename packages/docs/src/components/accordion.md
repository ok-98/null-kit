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

```html
<details class="accordion" name="faq">…</details>
<details class="accordion" name="faq">…</details>
```

## Colors

```html
<details class="accordion accordion-primary">…</details>
<details class="accordion accordion-error">…</details>
```

## Classes

| Class | Description |
|---|---|
| `.accordion` | Container on `<details>`; styles its direct `<summary>` |
| `.accordion-content` | Body below the summary |
| `.accordion-plus` | + / − marker instead of the arrow |
| `.accordion-primary` `-secondary` `-success` `-warning` `-error` `-info` | Border color; summary fills with it on hover |
