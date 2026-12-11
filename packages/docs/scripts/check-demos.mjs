// Fails when a null-kit class has no live demo in the docs.
// Every class defined in packages/null-kit/lib/{components,utilities} must
// appear in a class="..." attribute inside some ```html demo block under src/.
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import console from 'node:console'
import process from 'node:process'
import { URL, fileURLToPath } from 'node:url'

const docs = new URL('../src/', import.meta.url)
const lib = new URL('../../null-kit/lib/', import.meta.url)

function markdownFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) return markdownFiles(path)
    return entry.name.endsWith('.md') ? [path] : []
  })
}

const demoClasses = new Set()
for (const file of markdownFiles(fileURLToPath(docs))) {
  const markdown = readFileSync(file, 'utf8').replace(/\r\n/g, '\n')
  for (const [, html] of markdown.matchAll(/^```html demo[^\n]*\n([\s\S]*?)^```/gm)) {
    for (const [, list] of html.matchAll(/class="([^"]*)"/g)) {
      for (const name of list.split(/\s+/)) demoClasses.add(name)
    }
  }
}

// Legacy aliases kept only for compatibility; the docs don't show them.
const legacy = (dir, name) => /-(mag|warn|err)$/.test(name) || (dir === 'components' && /-acid$/.test(name))
// highlight.js adds its classes when the demo's script runs, so they aren't in the markup
const runtime = (name) => /^hljs(-|$)/.test(name)

const missing = []
for (const dir of ['components', 'utilities']) {
  const folder = new URL(`${dir}/`, lib)
  for (const file of readdirSync(folder)) {
    const css = readFileSync(new URL(file, folder), 'utf8')
      .replace(/\/\*[\s\S]*?\*\//g, '') // comments
      .replace(/url\([^)]*\)/g, '') // data URIs contain dots
      .replace(/@layer[^{;]*/g, '') // layer names like null-kit.components
    const classes = new Set([...css.matchAll(/\.([a-z][a-z0-9-]*[a-z0-9])(?=[\s.:,{>[)~+])/g)].map((m) => m[1]))
    for (const name of classes) {
      if (!legacy(dir, name) && !runtime(name) && !demoClasses.has(name)) missing.push(`${dir}/${file}: .${name}`)
    }
  }
}

if (missing.length) {
  console.error(`${missing.length} null-kit classes have no live demo (a \`\`\`html demo block in packages/docs/src):`)
  for (const line of missing) console.error(`  ${line}`)
  process.exit(1)
}
console.log(`Every null-kit class has a live demo (${demoClasses.size} classes used in demos).`)
