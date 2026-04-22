import { readdir, mkdir, watch } from "node:fs/promises"
import { readFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import postcss from "postcss"
import postcssImport from "postcss-import"
import autoprefixer from "autoprefixer"
import cssnano from "cssnano"

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..")
const LIB = path.join(ROOT, "lib")
const DIST = path.join(ROOT, "dist")
const PORT = 3000

const SERVE = Bun.argv.includes("--serve")
const WATCH = Bun.argv.includes("--watch") || SERVE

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
  const result = await Bun.build({
    entrypoints: [
      path.join(ROOT, "source", "index.ts"),
      path.join(ROOT, "source", "theme.ts"),
    ],
    outdir: ROOT,
    target: "node",
    format: "esm",
    external: ["tailwindcss", "tailwindcss/plugin"],
  })
  if (!result.success) throw new AggregateError(result.logs, "Plugin compile failed")
}

async function build(): Promise<void> {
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
    processCSS(all, [postcssImport({ root: LIB }), autoprefixer()]),
    processCSS(all, [postcssImport({ root: LIB }), autoprefixer(), cssnano({ preset: "default" })]),
    processCSS([themes], [autoprefixer()]),
    compilePlugins(),
  ])

  await Promise.all([
    Bun.write(path.join(DIST, "nullui.css"), full),
    Bun.write(path.join(DIST, "nullui.min.css"), minified),
    Bun.write(path.join(DIST, "themes.css"), themesOnly),
  ])

  const kb = (s: string): string => (Buffer.byteLength(s, "utf8") / 1024).toFixed(1) + " kB"
  console.log(`\nnullui build — ${Date.now() - start}ms`)
  console.log(`  dist/nullui.css       ${kb(full)}`)
  console.log(`  dist/nullui.min.css   ${kb(minified)}`)
  console.log(`  dist/themes.css       ${kb(themesOnly)}`)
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

function startServer(): void {
  Bun.serve({
    port: PORT,
    fetch(req: Request): Response {
      const url = new URL(req.url)
      let pathname = url.pathname
      if (pathname === "/") pathname = "/demo/index.html"
      else if (pathname.endsWith("/")) pathname += "index.html"
      return new Response(Bun.file(path.join(ROOT, pathname)))
    },
    error(err: Error): Response {
      return new Response(`404 — ${err.message}`, { status: 404 })
    },
  })
  console.log(`nullui dev → http://localhost:${PORT}/demo/\n`)
}

await build()

if (SERVE) startServer()
if (WATCH) await startWatcher()
