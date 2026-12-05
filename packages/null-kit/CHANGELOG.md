# null-kit

## 0.0.6

### Patch Changes

- 6b25571: Fix invalid CSS: `@property` color registrations used `var()` in `initial-value` (invalid, so browsers dropped all 18 rules), and `.input`'s dark override was a broken selector list mixing a selector with `@media`, so `data-theme="dark"` inputs never got acid text.

## 0.0.5

### Patch Changes

- b39af76: Mark `postcss` and `postcss-js` as external in the build script so they are not bundled into the plugin output

## 0.0.4

### Patch Changes

- ff68386: refactor css properties

## 0.0.3

### Patch Changes

- 849364e: fix tailwinds overrides

## 0.0.2

### Patch Changes

- fc2d983: fix theming

## 0.1.1

### Patch Changes

- initial beta release
