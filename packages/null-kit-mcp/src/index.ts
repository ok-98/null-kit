import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'

import { version } from '../package.json'
import { registerResources } from './resources.js'
import { registerTools } from './tools.js'

const INSTRUCTIONS = `null-kit is a CSS-only Tailwind v4 plugin (brutalist: zero radius, 3px borders, slab shadows).
- Use component classes first (.btn, .panel, .labelbar, .tag, .badge, .stat, …): see null-kit://components.
- For colors and shadows in markup, use the semantic Tailwind utilities, like daisyUI: bg-primary, text-primary-content, bg-base-100, text-base-content, border-rule, shadow-slab, hover:bg-primary. Variants and opacity modifiers work (md:border-b-rule, bg-primary/50).
- Never use raw palette names (acid, magenta, cyan, amber, blood, green, concrete-*) or arbitrary values (bg-(--acid), border-[var(--rule-color)]) in markup: they bypass the theme. Tokens with a "tailwind" field in null-kit://tokens are the allowed names.
- In plain CSS (@utility, component styles), use the semantic vars: var(--color-primary), var(--rule-color), var(--shadow-slab).
- Themes: data-theme="light" | "dark" on <html> or on any element to scope a theme to that subtree. Opt-in pairs (each also "<name>-dark"): neon, mono, ash (a calmer mono: charcoal, steel primary, rust secondary, small pale slabs, muted status colors), ice, phosphor, hazard. Also "retro" (Windows 95/98 easter egg, no dark variant). Enable with @plugin "null-kit" { themes: light --default, dark --prefersdark, neon, neon-dark; } or by linking null-kit/dist/themes/<name>.css.
- Never add border radius.`

const server = new McpServer({ name: 'null-kit', version }, { instructions: INSTRUCTIONS })

registerResources(server)
registerTools(server)

await server.connect(new StdioServerTransport())
