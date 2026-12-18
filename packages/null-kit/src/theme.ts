/**
 * null-kit/theme — define custom themes inline in CSS
 *
 * @example
 * ```css
 * @plugin "null-kit/theme" {
 *   name: "mybrand";
 *   default: true;
 *   color-scheme: "light";
 *   --color-primary: #c6ff00;
 * }
 * ```
 */
import plugin from "tailwindcss/plugin"

export type ColorScheme = "light" | "dark"

export interface NullKitThemeOptions {
  /** Theme name, matched by `data-theme="<name>"`. Required; the theme is skipped without it. End it in `dark` for a dark theme. */
  name: string
  /** Also apply the theme when the page has no `data-theme`. */
  default?: boolean
  /** Sets `color-scheme` for the theme. With `default: true`, component dark overrides follow it instead of the OS. */
  "color-scheme"?: ColorScheme
  /** Any token to override, e.g. `--color-primary`, `--rule-color`. */
  [token: `--${string}`]: string | undefined
}

export default plugin.withOptions<NullKitThemeOptions>(
  function nullKitThemePlugin(options) {
    return function ({ addBase }) {
      const {
        name,
        default: isDefault = false,
        "color-scheme": colorScheme,
        ...tokens
      } = options ?? {}

      if (!name) {
        console.warn("[null-kit/theme] `name` option is required — theme skipped")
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

      addBase({ [`:root[data-theme="${name}"], [data-theme="${name}"]`]: declarations })

      if (isDefault) {
        addBase({ ":root:not([data-theme])": declarations })
      }
    }
  },
  function nullKitThemeConfig(options) {
    const colorScheme = options?.["color-scheme"]?.replace(/['"]/g, "")
    if (!options?.name || !options.default || !colorScheme) return {}
    return { theme: { extend: { nullKitTheme: { defaultColorScheme: colorScheme } } } }
  },
)
