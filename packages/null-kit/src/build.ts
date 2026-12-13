import { readFileSync } from "node:fs"
import { mkdir, readdir, readFile, watch,writeFile } from "node:fs/promises"
import { createServer } from "node:http"
import path from "node:path"
import { extname } from "node:path"
import { fileURLToPath } from "node:url"

import autoprefixer from "autoprefixer"
import cssnano from "cssnano"
import { build as esbuild } from "esbuild"
import postcss from "postcss"
import postcssImport from "postcss-import"

import { buildThemeBlocks, parseThemesOption } from "./themes.js"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.join(__dirname, "..")
const LIB = path.join(ROOT, "lib")
const DIST = path.join(ROOT, "dist")
const PORT = 3000

const SERVE = process.argv.includes("--serve")
const WATCH = process.argv.includes("--watch") || SERVE

async function readGroup(dir: string): Promise<string[]> {
  const dirPath = path.join(LIB, dir)
  const files = (await readdir(dirPath)).filter((f) => f.endsWith(".css")).sort()
  return files.map((f) => readFileSync(path.join(dirPath, f), "utf8"))
}

async function processCSS(chunks: string[][], plugins: postcss.AcceptedPlugin[]): Promise<string> {
  const combined = chunks.flat().join("\n\n")
  const result = await postcss(plugins).process(combined, { from: LIB, map: false })
  return result.css
}

async function compilePlugins(): Promise<void> {
  await esbuild({
    entryPoints: {
      index: path.join(__dirname, "index.ts"),
      theme: path.join(__dirname, "theme.ts"),
    },
    outdir: ROOT,
    format: "esm",
    platform: "node",
    target: "node20",
    external: ["tailwindcss", "tailwindcss/plugin", "postcss", "postcss-js"],
    bundle: true,
  })
}

async function build(): Promise<void> {
  const start = Date.now()

  await mkdir(DIST, { recursive: true })

  const defaultEntries = parseThemesOption(undefined)
  const [base, themeChunks, components, utilities] = await Promise.all([
    readGroup("base"),
    Promise.all(
      defaultEntries.map(async (entry) => {
        const css = await readFile(path.join(LIB, "themes", `${entry.name}.css`), "utf8")
        return buildThemeBlocks(css, entry)
      })
    ),
    readGroup("components"),
    readGroup("utilities"),
  ])

  const all = [base, themeChunks, components, utilities]

  const [full, minified, themesOnly] = await Promise.all([
    processCSS(all, [postcssImport({ root: LIB }), autoprefixer()]),
    processCSS(all, [postcssImport({ root: LIB }), autoprefixer(), cssnano({ preset: "default" })]),
    processCSS([themeChunks], [autoprefixer()]),
    compilePlugins(),
  ])

  // One file per theme, so prebuilt-CSS users can opt in: dist/themes/neon.css etc.
  const themeFiles = (await readdir(path.join(LIB, "themes"))).filter((f) => f.endsWith(".css"))
  await mkdir(path.join(DIST, "themes"), { recursive: true })
  await Promise.all(themeFiles.map(async (f) => {
    const css = await processCSS([[await readFile(path.join(LIB, "themes", f), "utf8")]], [autoprefixer()])
    await writeFile(path.join(DIST, "themes", f), css)
  }))

  await Promise.all([
    writeFile(path.join(DIST, "null-kit.css"), full),
    writeFile(path.join(DIST, "null-kit.min.css"), minified),
    writeFile(path.join(DIST, "themes.css"), themesOnly),
  ])

  const kb = (s: string): string => (Buffer.byteLength(s, "utf8") / 1024).toFixed(1) + " kB"
  console.log(`\nnull-kit build — ${Date.now() - start}ms`)
  console.log(`  dist/null-kit.css       ${kb(full)}`)
  console.log(`  dist/null-kit.min.css   ${kb(minified)}`)
  console.log(`  dist/themes.css       ${kb(themesOnly)}`)
  console.log(`  dist/themes/*.css     ${themeFiles.length} themes`)
  console.log(`  index.js + theme.js   compiled\n`)
}

async function startWatcher(): Promise<void> {
  const watcher = watch(ROOT, { recursive: true })
  for await (const event of watcher) {
    const f = event.filename ?? ""
    if (
      (f.endsWith(".css") || f.endsWith(".ts")) &&
      !f.includes("dist") &&
      !f.includes("node_modules") &&
      !f.includes("index.js") &&
      !f.includes("theme.js")
    ) {
      await build().catch(console.error)
    }
  }
}

const MIME: Record<string, string> = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "application/javascript",
  ".json": "application/json",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
}

function startServer(): void {
  createServer(async (req, res) => {
    let pathname = new URL(req.url ?? "/", `http://localhost:${PORT}`).pathname
    if (pathname === "/") pathname = "/demo/index.html"
    else if (pathname.endsWith("/")) pathname += "index.html"

    const filePath = path.join(ROOT, pathname)
    try {
      const data = await readFile(filePath)
      const mime = MIME[extname(filePath)] ?? "application/octet-stream"
      res.writeHead(200, { "Content-Type": mime })
      res.end(data)
    } catch {
      res.writeHead(404, { "Content-Type": "text/plain" })
      res.end(`404 — ${pathname}`)
    }
  }).listen(PORT, () => {
    console.log(`null-kit dev → http://localhost:${PORT}/demo/\n`)
  })
}

await build()

if (SERVE) startServer()
if (WATCH) await startWatcher()
