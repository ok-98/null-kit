import { spawn } from "bun"
import { join } from "node:path"
import { fileURLToPath } from "node:url"

const ROOT = join(fileURLToPath(import.meta.url), "..")
const PORT = 3000

const watcher = spawn(["bun", "--watch", "build.ts"], {
  stdout: "inherit",
  stderr: "inherit",
  cwd: ROOT,
})

Bun.serve({
  port: PORT,
  fetch(req: Request): Response {
    const url = new URL(req.url)
    let pathname = url.pathname

    if (pathname === "/") pathname = "/demo/index.html"
    else if (pathname.endsWith("/")) pathname += "index.html"

    const file = Bun.file(join(ROOT, pathname))
    return new Response(file)
  },
  error(err: Error): Response {
    return new Response(`404 — ${err.message}`, { status: 404 })
  },
})

console.log(`\nnullui dev server → http://localhost:${PORT}/demo/\n`)

process.on("exit", () => { watcher.kill() })
