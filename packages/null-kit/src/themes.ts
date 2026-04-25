import postcss from "postcss"

export interface ThemeEntry {
  name: string
  isDefault: boolean
  isPrefersDark: boolean
}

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

  function rewriteSelector(sel: string, replacement: string): string {
    return sel.replace(
      new RegExp(`(:root)?\\[data-theme="${escaped}"\\]`, "g"),
      replacement,
    )
  }

  const defaultNodes: postcss.Rule[] = []
  const prefersNodes: postcss.Rule[] = []

  root.walkRules((rule) => {
    if (rule.parent?.type !== "root") return
    if (!rule.selector.includes(`[data-theme="${themeName}"]`)) return

    if (isDefault) {
      const clone = rule.clone()
      clone.selector = rewriteSelector(rule.selector, ":root")
      defaultNodes.push(clone)
    }
    if (isPrefersDark) {
      const clone = rule.clone()
      clone.selector = rewriteSelector(rule.selector, ":root:not([data-theme])")
      prefersNodes.push(clone)
    }
  })

  // Prepend :root default block — [data-theme] has higher specificity, always wins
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
