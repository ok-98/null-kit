import { readdirSync,readFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

import postcss from "postcss"
import postcssJs from "postcss-js"
import plugin from "tailwindcss/plugin"

import type { ColorScheme } from "./theme.js"
import { buildThemeBlocks, parseThemesOption } from "./themes.js"

/**
 * Options for `@plugin "null-kit" { … }`.
 *
 * @example
 * ```css
 * @plugin "null-kit" {
 *   exclude: "modal, avatar";
 *   themes: light --default, dark --prefersdark, neon, neon-dark;
 * }
 * ```
 */
export interface NullKitOptions {
  /**
   * Components or utilities to leave out, as a comma-separated string or array.
   * Names are the CSS file names in `lib/components` and `lib/utilities`
   * (`card` for Panel + Labelbar, `glitch`, `join`), not class names.
   */
  exclude?: string | string[]
  /**
   * Themes to include, from `lib/themes`, as a comma-separated string or array.
   * Default: `light --default, dark --prefersdark`. Listing themes replaces the
   * default, so keep `light` and `dark` in the list if you still want them.
   * `--default` marks the theme used without `data-theme`; `--prefersdark` the one
   * used instead when the system prefers dark. Unknown names are skipped with a warning.
   */
  themes?: string | string[]
}

interface SourceFile {
  name: string
  css: string
}

const ROOT = path.dirname(fileURLToPath(import.meta.url))

// Semantic names only (daisyUI-style): markup says what a color means, the theme says which color it is.
// Raw palette vars (--acid, --concrete-*) stay out of the Tailwind theme on purpose.
const SEMANTIC = ["primary", "secondary", "accent", "neutral", "info", "success", "warning", "error"]

// Tailwind theme colors pointing at null-kit's runtime vars (theme switching keeps working)
const TAILWIND_COLORS: Record<string, string> = {
  ...Object.fromEntries(SEMANTIC.flatMap((c) => [
    [c, `var(--color-${c})`],
    [`${c}-content`, `var(--color-${c}-content)`],
  ])),
  "base-100": "var(--color-base-100)",
  "base-200": "var(--color-base-200)",
  "base-300": "var(--color-base-300)",
  "base-content": "var(--color-base-content)",
  // Theme-aware rule line: black in light, acid in dark
  rule: "var(--rule-color)",
}

const TAILWIND_SHADOWS: Record<string, string> = Object.fromEntries(
  ["slab-sm", "slab", "slab-lg"].map((s) => [s, `var(--shadow-${s})`]),
)

function libPath(...parts: string[]): string {
  return path.join(ROOT, "lib", ...parts)
}

function readCss(relPath: string): string {
  return readFileSync(libPath(relPath), "utf8")
}

function readGroup(dir: string): SourceFile[] {
  const files = readdirSync(libPath(dir))
    .filter((f) => f.endsWith(".css"))
    .sort()
  return files.map((f) => ({
    name: path.basename(f, ".css"),
    css: readCss(path.join(dir, f)),
  }))
}

function parseExclude(opt: NullKitOptions["exclude"]): string[] {
  if (!opt) return []
  if (Array.isArray(opt)) return opt
  return opt.split(",").map((s) => s.trim())
}

function toJs(cssString: string) {
  const root = postcss.parse(cssString)
  root.each((node) => {
    if (node.type === "atrule" && node.name === "import") node.remove()
  })
  return postcssJs.objectify(root)
}

// Strips the outer @layer null-kit.* wrapper so content lands as unlayered
// styles inside @layer base. Unlayered-in-base wins over other unlayered-in-base
// content (Tailwind preflight) via specificity: .btn [0,1,0] > * [0,0,0].
// Tailwind utilities (@layer utilities, top-level) still beat us — correct.
function toJsStripped(cssString: string, defaultColorScheme?: ColorScheme) {
  const root = postcss.parse(cssString)
  root.each((node) => {
    if (node.type === "atrule" && node.name === "import") {
      node.remove()
    } else if (node.type === "atrule" && node.name === "layer" && node.nodes) {
      node.replaceWith(...node.nodes)
    }
  })
  if (defaultColorScheme) {
    // Component rules that normally follow the OS should follow the chosen default.
    root.walkAtRules("media", (rule) => {
      if (rule.params !== "(prefers-color-scheme: dark)") return
      if (defaultColorScheme === "light") rule.remove()
      else if (rule.nodes) rule.replaceWith(...rule.nodes)
    })
  }
  return postcssJs.objectify(root)
}


export default plugin.withOptions<NullKitOptions>(
  function nullKitPlugin(options = {}) {
    const exclude = parseExclude(options.exclude)
    const configuredThemes = parseThemesOption(options.themes)

    return function ({ addBase, addVariant, theme: themeValue }) {
      const customScheme = themeValue("nullKitTheme.defaultColorScheme")
      const defaultColorScheme = customScheme === "light" || customScheme === "dark" ? customScheme : undefined
      const themeEntries = defaultColorScheme ? configuredThemes.map((entry) => ({
        ...entry,
        isDefault: entry.name === defaultColorScheme,
        isPrefersDark: false,
      })) : configuredThemes
      addBase(toJs(readCss("base/fonts.css")))
      addBase(toJs(readCss("base/animations.css")))
      addBase(toJs(readCss("base/properties.css")))
      addBase(toJs(readCss("base/reset.css")))
      addBase(toJs(readCss("base/rootcolor.css")))

      for (const entry of themeEntries) {
        try {
          const raw = readCss(`themes/${entry.name}.css`)
          addBase(toJs(buildThemeBlocks(raw, entry)))
        } catch {
          console.warn(`[null-kit] theme "${entry.name}" not found`)
        }
      }

      const prefersEntry = themeEntries.find((e) => e.isPrefersDark)
      if (themeEntries.length || defaultColorScheme) {
        const darkName = prefersEntry && prefersEntry.name !== "light" ? prefersEntry.name : "dark"
        // Any theme named "*dark" (dark, neon-dark) is a dark theme, matching the component @scope rules.
        const theme = `:is([data-theme="${darkName}"], [data-theme$="dark"])`
        const boundary = `[data-theme]:not(${theme})`
        const darkMode = "--null-kit-dark-mode"
        // The selector covers theme roots and uninterrupted dark sections.
        // The inherited state handles dark sections that re-enter below a light boundary.
        addBase({
          ":where(:root, [data-theme])": { [darkMode]: "0" },
          [`:where(${theme})`]: { [darkMode]: "1" },
        })
        const variants = [
          `&:where(${theme}, ${theme} :not(${boundary}, ${theme} ${boundary} *))`,
          `@container style(${darkMode}: 1) { &:not(:where([data-theme])) }`,
        ]
        const defaultDark = defaultColorScheme
          ? defaultColorScheme === "dark"
          : themeEntries.some((entry) => entry.isDefault && entry.name === darkName)
        const systemDark = prefersEntry ? prefersEntry.name === darkName : defaultDark
        if (defaultDark || systemDark) {
          const systemRoot = ":root:not([data-theme])"
          const rootState = { [`:where(${systemRoot})`]: { [darkMode]: "1" } }
          const rootVariant = `&:where(${systemRoot}, ${systemRoot} :not([data-theme], [data-theme] *))`
          if (defaultDark === systemDark) {
            addBase(rootState)
            variants.push(rootVariant)
          } else {
            const media = `@media (prefers-color-scheme: ${systemDark ? "dark" : "light"})`
            addBase({ [media]: rootState })
            variants.push(`${media} { ${rootVariant} }`)
          }
        }
        addVariant("dark", variants)
      }

      for (const { name, css: src } of readGroup("components")) {
        if (!exclude.includes(name)) addBase(toJsStripped(src, defaultColorScheme))
      }

      for (const { name, css: src } of readGroup("utilities")) {
        if (!exclude.includes(name)) addBase(toJsStripped(src, defaultColorScheme))
      }
    }
  },
  function nullKitConfig() {
    // Real Tailwind utilities for the tokens, so variants work: hover:bg-primary, md:border-rule, shadow-slab
    return { theme: { extend: { colors: TAILWIND_COLORS, boxShadow: TAILWIND_SHADOWS } } }
  }
)
