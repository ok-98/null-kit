/**
 * nullui/theme — define custom themes inline in CSS
 *
 * Usage:
 *   @plugin "nullui/theme" {
 *     name: "mybrand";
 *     default: true;
 *     color-scheme: "light";
 *     --color-primary: oklch(60% 0.3 140);
 *     --color-primary-content: oklch(95% 0.01 140);
 *   }
 */
import plugin from "tailwindcss/plugin"

export default plugin.withOptions(function nulluiThemePlugin(options = {}) {
  return function ({ addBase }) {
    const {
      name,
      default: isDefault = false,
      "color-scheme": colorScheme,
      ...tokens
    } = options

    if (!name) {
      console.warn("[nullui/theme] `name` option is required — theme skipped")
      return
    }

    const declarations = {}

    if (colorScheme) {
      declarations["color-scheme"] = colorScheme.replace(/['"]/g, "")
    }

    for (const [key, value] of Object.entries(tokens)) {
      if (typeof value === "string") {
        declarations[key] = value
      }
    }

    const themeRule = { [`:root[data-theme="${name}"]`]: declarations }
    addBase(themeRule)

    if (isDefault) {
      addBase({ ":root": declarations })
    }
  }
})
