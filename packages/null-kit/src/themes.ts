import postcss from "postcss"

export interface ThemeEntry {
  name: string
  isDefault: boolean
  isPrefersDark: boolean
}

// Every other theme in lib/themes is opt-in: list it in the plugin's `themes` option,
// or link dist/themes/<name>.css next to the prebuilt CSS.
const DEFAULT_THEMES = "light --default, dark --prefersdark"

export function parseThemesOption(input: string | string[] | undefined): ThemeEntry[] {
  const str = input == null
    ? DEFAULT_THEMES
    : Array.isArray(input)
      ? input.join(",")
      : String(input)
  return str
    .split(",")
    .map((part) => {
      const tokens = part.trim().split(/\s+/)
      const name = tokens[0]
      if (!name) return null
      return {
        name,
        isDefault: tokens.includes("--default"),
        isPrefersDark: tokens.includes("--prefersdark"),
      }
    })
    .filter((e): e is ThemeEntry => e !== null && e.name.length > 0)
}

export function buildThemeBlocks(themeCss: string, entry: ThemeEntry): string {
  const root = postcss.parse(themeCss)
  const { name: themeName, isDefault, isPrefersDark } = entry
  const escaped = themeName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

  // `:root[data-theme=x], [data-theme=x]` both rewrite to the same selector: dedupe
  function rewriteSelector(rule: postcss.Rule, replacement: string): string[] {
    const pattern = new RegExp(`(:root)?\\[data-theme="${escaped}"\\]`, "g")
    return [...new Set(rule.selectors.map((sel) => sel.replace(pattern, replacement)))]
  }

  const defaultNodes: postcss.Rule[] = []
  const prefersNodes: postcss.Rule[] = []

  root.walkRules((rule) => {
    if (rule.parent?.type !== "root") return
    if (!rule.selector.includes(`[data-theme="${themeName}"]`)) return

    if (isDefault) {
      const clone = rule.clone()
      clone.selectors = rewriteSelector(rule, ":where(:root)")
      defaultNodes.push(clone)
    }
    if (isPrefersDark) {
      const clone = rule.clone()
      clone.selectors = rewriteSelector(rule, ":where(:root):not([data-theme])")
      prefersNodes.push(clone)
    }
  })

  // Keep the built-in fallback weaker than both an explicit theme and a custom default.
  defaultNodes.reverse().forEach((n) => root.prepend(n))

  if (prefersNodes.length > 0) {
    const media = postcss.atRule({
      name: "media",
      params: "(prefers-color-scheme: dark)",
    })
    prefersNodes.forEach((n) => media.append(n))
    root.append(media)
  }

  return root.toResult().css
}
