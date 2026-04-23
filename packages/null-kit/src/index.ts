import { readdirSync,readFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

import postcss from "postcss"
import postcssJs from "postcss-js"
import plugin from "tailwindcss/plugin"

import { buildThemeBlocks, parseThemesOption } from "./themes.js"

export interface NullKitOptions {
  exclude?: string | string[]
  themes?: string
}

interface SourceFile {
  name: string
  css: string
}

const ROOT = path.dirname(fileURLToPath(import.meta.url))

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

/**
 * Convert raw CSS string → CSS-in-JS object for Tailwind v4 plugin API.
 * addBase/addComponents/addUtilities in v4 require CssInJs objects, not strings.
 * postcss-js.objectify handles @layer, @property, @keyframes, @media, etc.
 *
 * @import at-rules are stripped — they must appear before any layers in CSS,
 * so they can't be injected via addBase. Fonts should be loaded separately.
 */
function toJs(cssString: string) {
  const root = postcss.parse(cssString)
  // Remove bare @import rules (no block body) — postcss-js mangles their URLs
  // and they're invalid inside @layer blocks anyway.
  root.each((node) => {
    if (node.type === "atrule" && node.name === "import") {
      node.remove()
    }
  })
  return postcssJs.objectify(root)
}

export default plugin.withOptions<NullKitOptions>(
  function nullKitPlugin(options = {}) {
    const exclude = parseExclude(options.exclude)
    const themeEntries = parseThemesOption(options.themes)

    // addBase is the only add* that correctly handles @layer wrappers in CSS-in-JS.
    // addComponents/addUtilities strip or ignore @layer declarations inside their input.
    // Since every CSS file in lib/ already carries its own @layer null-kit.* wrapper,
    // routing everything through addBase preserves the layer structure correctly.
    return function ({ addBase, addComponents, addUtilities, addVariant }) {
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

      // Register dark: variant based on configured prefersdark theme
      const prefersEntry = themeEntries.find((e) => e.isPrefersDark)
      if (prefersEntry) {
        addVariant("dark", [
          `[data-theme="${prefersEntry.name}"] &`,
          `@media (prefers-color-scheme: dark) { :root:not([data-theme]) & }`,
        ])
      } else {
        const darkEntry = themeEntries.find((e) => !e.isDefault) ?? themeEntries[1]
        if (darkEntry) addVariant("dark", `[data-theme="${darkEntry.name}"] &`)
      }

      for (const { name, css: src } of readGroup("components")) {
        if (!exclude.includes(name)) addComponents(toJs(src))
      }

      for (const { name, css: src } of readGroup("utilities")) {
        if (!exclude.includes(name)) addUtilities(toJs(src))
      }
    }
  },
  function nullKitConfig(options = {}) {
    const themeEntries = parseThemesOption(options?.themes)
    const prefersEntry = themeEntries.find((e) => e.isPrefersDark)

    if (prefersEntry) {
      return {
        darkMode: ["variant", [
          `[data-theme="${prefersEntry.name}"] &`,
          `@media (prefers-color-scheme: dark) { :root:not([data-theme]) & }`,
        ]] as const,
      }
    }
    return {}
  }
)
