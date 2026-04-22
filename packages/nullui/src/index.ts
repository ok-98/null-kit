import plugin from "tailwindcss/plugin"
import { readFileSync, readdirSync } from "node:fs"
import { fileURLToPath } from "node:url"
import path from "node:path"

export interface NulluiOptions {
  exclude?: string | string[]
}

interface SourceFile {
  name: string
  css: string
}

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..")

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

function parseExclude(opt: NulluiOptions["exclude"]): string[] {
  if (!opt) return []
  if (Array.isArray(opt)) return opt
  return opt.split(",").map((s) => s.trim())
}

// Tailwind v4 CssInJs types don't accept raw strings, but the runtime does.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const css = (s: string): any => s

export default plugin.withOptions<NulluiOptions>(
  function nulluiPlugin(options = {}) {
    const exclude = parseExclude(options.exclude)

    return function ({ addBase, addComponents, addUtilities }) {
      addBase(css(readCss("base/fonts.css")))
      addBase(css(readCss("base/animations.css")))
      addBase(css(readCss("base/properties.css")))
      addBase(css(readCss("base/reset.css")))
      addBase(css(readCss("base/rootcolor.css")))
      addBase(css(readCss("themes/light.css")))
      addBase(css(readCss("themes/dark.css")))

      for (const { name, css: src } of readGroup("components")) {
        if (!exclude.includes(name)) addComponents(css(src))
      }

      for (const { name, css: src } of readGroup("utilities")) {
        if (!exclude.includes(name)) addUtilities(css(src))
      }
    }
  },
  function nulluiConfig(_options = {}) {
    return {}
  }
)
