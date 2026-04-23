/**
 * void-ui/theme — define custom themes inline in CSS
 *
 * @example
 * ```css
 * @plugin "void-ui/theme" {
 *   name: "mybrand";
 *   default: true;
 *   color-scheme: "light";
 *   --color-primary: #c6ff00;
 * }
 * ```
 */
import plugin from "tailwindcss/plugin"

export type ColorScheme = "light" | "dark"

export interface VoidUiThemeOptions {
  name: string
  default?: boolean
  "color-scheme"?: ColorScheme
  [token: `--${string}`]: string | undefined
}

export default plugin.withOptions<VoidUiThemeOptions>(
  function voidUiThemePlugin(options) {
    return function ({ addBase }) {
      const {
        name,
        default: isDefault = false,
        "color-scheme": colorScheme,
        ...tokens
      } = options ?? {}

      if (!name) {
        console.warn("[void-ui/theme] `name` option is required — theme skipped")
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
