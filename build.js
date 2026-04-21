import { readdir, mkdir } from "node:fs/promises"
import { readFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import postcss from "postcss"
import postcssImport from "postcss-import"
import autoprefixer from "autoprefixer"
import cssnano from "cssnano"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const SRC = path.join(__dirname, "src")
const DIST = path.join(__dirname, "dist")

async function readGroup(dir) {
  const dirPath = path.join(SRC, dir)
  const files = (await readdir(dirPath)).filter((f) => f.endsWith(".css")).sort()
  return files.map((f) => readFileSync(path.join(dirPath, f), "utf8"))
}

async function process(cssChunks, plugins) {
  const combined = cssChunks.flat().join("\n\n")
  const result = await postcss(plugins).process(combined, {
    from: SRC,
    map: false,
  })
  return result.css
}

async function build() {
  const start = Date.now()

  await mkdir(DIST, { recursive: true })

  const [base, themes, components, utilities] = await Promise.all([
    readGroup("base"),
    readGroup("themes"),
    readGroup("components"),
    readGroup("utilities"),
  ])

  const all = [base, themes, components, utilities]

  const [full, minified, themesOnly] = await Promise.all([
    process(all, [postcssImport({ root: SRC }), autoprefixer]),
    process(all, [postcssImport({ root: SRC }), autoprefixer, cssnano({ preset: "default" })]),
    process([themes], [autoprefixer]),
  ])

  await Promise.all([
    Bun.write(path.join(DIST, "nullui.css"), full),
    Bun.write(path.join(DIST, "nullui.min.css"), minified),
    Bun.write(path.join(DIST, "themes.css"), themesOnly),
  ])

  const elapsed = Date.now() - start
  const kb = (str) => (Buffer.byteLength(str, "utf8") / 1024).toFixed(1) + " kB"

  console.log(`\nnullui build — ${elapsed}ms\n`)
  console.log(`  dist/nullui.css       ${kb(full)}`)
  console.log(`  dist/nullui.min.css   ${kb(minified)}`)
  console.log(`  dist/themes.css       ${kb(themesOnly)}`)
  console.log()
}

build().catch((err) => {
  console.error(err)
  process.exit(1)
})
