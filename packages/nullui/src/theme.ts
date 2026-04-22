/**
 * nullui/theme — define custom themes inline in CSS
 *
 * @example
 * ```css
 * @plugin "nullui/theme" {
 *   name: "mybrand";
 *   default: true;
 *   color-scheme: "light";
 *   --color-primary: #c6ff00;
 * }
 * ```
 */
import plugin from "tailwindcss/plugin"

export type ColorScheme = "light" | "dark"

export interface NulluiThemeOptions {
  name: string
  default?: boolean
  "color-scheme"?: ColorScheme
  [token: `--${string}`]: string | undefined
}

export default plugin.withOptions<NulluiThemeOptions>(
  function nulluiThemePlugin(options) {
    return function ({ addBase }) {
      const {
        name,
        default: isDefault = false,
        "color-scheme": colorScheme,
        ...tokens
      } = options ?? {}

      if (!name) {
        console.warn("[nullui/theme] `name` option is required — theme skipped")
        return
      }

      const declarations: Record<string, string> = {}

      if (colorScheme) {
        declarations["color-scheme"] = colorScheme.replace(/['"]/g, "")
      }

      for (const [key, value] of Object.entries(tokens)) {
        if (typeof value === "string") {
          declarations[key] = value
        }
      }

      addBase({ [`:root[data-theme="${name}"]`]: declarations })

      if (isDefault) {
        addBase({ ":root": declarations })
      }
    }
  }
)
