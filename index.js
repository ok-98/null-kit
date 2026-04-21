import plugin from "tailwindcss/plugin"
import { readFileSync, readdirSync } from "node:fs"
import { fileURLToPath } from "node:url"
import path from "node:path"

const __dirname = path.dirname(fileURLToPath(import.meta.url))

function srcPath(...parts) {
  return path.join(__dirname, "src", ...parts)
}

function readCss(relPath) {
  return readFileSync(srcPath(relPath), "utf8")
}

function readGroup(dir) {
  const files = readdirSync(srcPath(dir))
    .filter((f) => f.endsWith(".css"))
    .sort()
  return files.map((f) => ({ name: path.basename(f, ".css"), css: readCss(path.join(dir, f)) }))
}

export default plugin.withOptions(
  function nulluiPlugin(options = {}) {
    const exclude = Array.isArray(options.exclude)
      ? options.exclude
      : typeof options.exclude === "string"
        ? options.exclude.split(",").map((s) => s.trim())
        : []

    return function ({ addBase, addComponents, addUtilities }) {
      // Base: always included
      addBase(readCss("base/reset.css"))
      addBase(readCss("base/properties.css"))
      addBase(readCss("base/rootcolor.css"))

      // Themes: always included
      addBase(readCss("themes/light.css"))
      addBase(readCss("themes/dark.css"))

      // Components: skip excluded
      for (const { name, css } of readGroup("components")) {
        if (!exclude.includes(name)) {
          addComponents(css)
        }
      }

      // Utilities: skip excluded
      for (const { name, css } of readGroup("utilities")) {
        if (!exclude.includes(name)) {
          addUtilities(css)
        }
      }
    }
  },
  function nulluiConfig(_options = {}) {
    // nullui colors live in CSS vars only — not in Tailwind theme keys
    return {}
  }
)
