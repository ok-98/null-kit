import { copyFileSync, cpSync, watchFile } from 'node:fs'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

import { defineConfig } from 'vitepress'

// `pnpm dev` copies the built CSS once; keep the copy in step with later rebuilds
const builtCss = createRequire(import.meta.url).resolve('null-kit/css').replace('null-kit.css', 'null-kit.min.css')
const previewCss = fileURLToPath(new URL('../src/public/preview/null-kit.min.css', import.meta.url))
// Opt-in themes (dist/themes/*.css), linked by the demo frames
const builtThemes = builtCss.replace('null-kit.min.css', 'themes')
const previewThemes = fileURLToPath(new URL('../src/public/preview/themes', import.meta.url))

export default defineConfig({
  title: 'null-kit',
  description: 'CSS-only design system — Tailwind v4 plugin. Brutalist. Cyberpunk. Zero radii.',
  base: '/null-kit/',
  srcDir: 'src',

  vite: {
    plugins: [{
      name: 'null-kit-preview-css',
      apply: 'serve',
      configureServer(server) {
        watchFile(builtCss, { interval: 500 }, () => {
          copyFileSync(builtCss, previewCss)
          cpSync(builtThemes, previewThemes, { recursive: true })
          server.ws.send({ type: 'full-reload' })
        })
      },
    }],
  },

  markdown: {
    // ```html demo renders the example live (theme/Demo.vue) above its code.
    // ```html demo height=320 fixes the frame height, for fixed-position or
    // pop-out components that don't stretch the document.
    config(md) {
      const fence = md.renderer.rules.fence!
      md.renderer.rules.fence = (tokens, idx, options, env, self) => {
        const token = tokens[idx]!
        const [lang, flag, ...rest] = token.info.trim().split(/\s+/)
        if (lang !== 'html' || flag !== 'demo') return fence(tokens, idx, options, env, self)
        const height = rest.find((arg) => arg.startsWith('height='))?.slice('height='.length)
        token.info = 'html'
        const code = encodeURIComponent(token.content)
        const heightAttr = height ? ` height="${height}"` : ''
        return `<Demo code="${code}"${heightAttr} />` + fence(tokens, idx, options, env, self)
      }
    },
  },

  head: [
    // Apply the stored palette before first paint (theme/palette.ts keeps it in sync).
    ['script', {}, `document.documentElement.dataset.palette = localStorage.getItem('nk-palette') || 'null'`],
    ['link', {
      rel: 'preconnect',
      href: 'https://fonts.googleapis.com',
    }],
    ['link', {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap',
    }],
  ],

  themeConfig: {
    nav: [
      { text: 'Guide', link: '/getting-started' },
      { text: 'Tokens', link: '/design-tokens' },
      { text: 'Components', link: '/components/' },
      { text: 'Utilities', link: '/utilities/' },
    ],

    sidebar: [
      {
        text: 'Introduction',
        items: [
          { text: 'Getting Started', link: '/getting-started' },
          { text: 'Design Tokens', link: '/design-tokens' },
          { text: 'Themes', link: '/themes' },
          { text: 'Theme Generator', link: '/theme-generator' },
          { text: 'AI Coding Assistants', link: '/mcp' },
        ],
      },
      {
        text: 'Components',
        link: '/components/',
        items: [
          { text: 'Accordion', link: '/components/accordion' },
          { text: 'Alert', link: '/components/alert' },
          { text: 'App Shell', link: '/components/app-shell' },
          { text: 'Avatar', link: '/components/avatar' },
          { text: 'Badge', link: '/components/badge' },
          { text: 'Breadcrumb', link: '/components/breadcrumb' },
          { text: 'Button', link: '/components/button' },
          { text: 'Checkbox', link: '/components/checkbox' },
          { text: 'Code Block', link: '/components/code-block' },
          { text: 'Description List', link: '/components/description-list' },
          { text: 'Divider', link: '/components/divider' },
          { text: 'Drawer', link: '/components/drawer' },
          { text: 'Dropdown', link: '/components/dropdown' },
          { text: 'Empty State', link: '/components/empty-state' },
          { text: 'FAB', link: '/components/fab' },
          { text: 'Fieldset', link: '/components/fieldset' },
          { text: 'File Input', link: '/components/file-input' },
          { text: 'Filter Chips', link: '/components/filter-chip' },
          { text: 'Form Field', link: '/components/form-field' },
          { text: 'Input', link: '/components/input' },
          { text: 'Keyboard Shortcuts', link: '/components/kbd' },
          { text: 'Loading', link: '/components/loading' },
          { text: 'Menu', link: '/components/menu' },
          { text: 'Meter', link: '/components/meter' },
          { text: 'Modal', link: '/components/modal' },
          { text: 'Navbar', link: '/components/navbar' },
          { text: 'Page Header', link: '/components/page-header' },
          { text: 'Pagination', link: '/components/pagination' },
          { text: 'Panel + Labelbar', link: '/components/panel' },
          { text: 'Progress', link: '/components/progress' },
          { text: 'Radio', link: '/components/radio' },
          { text: 'Range', link: '/components/range' },
          { text: 'Rating', link: '/components/rating' },
          { text: 'Select', link: '/components/select' },
          { text: 'Skeleton', link: '/components/skeleton' },
          { text: 'Skip Link', link: '/components/skip-link' },
          { text: 'Sortable Headers', link: '/components/table-sort' },
          { text: 'Stat', link: '/components/stat' },
          { text: 'Steps', link: '/components/steps' },
          { text: 'Table', link: '/components/table' },
          { text: 'Table Toolbar', link: '/components/table-toolbar' },
          { text: 'Tabs', link: '/components/tabs' },
          { text: 'Tag + Cap', link: '/components/tag' },
          { text: 'Timeline', link: '/components/timeline' },
          { text: 'Toast', link: '/components/toast' },
          { text: 'Toggle', link: '/components/toggle' },
          { text: 'Tooltip', link: '/components/tooltip' },
        ],
      },
      {
        text: 'Utilities',
        link: '/utilities/',
        items: [
          { text: 'Colors', link: '/utilities/colors' },
          { text: 'Glitch and motion', link: '/utilities/glitch' },
          { text: 'Scanlines and noise', link: '/utilities/scanlines' },
          { text: 'Hatched', link: '/utilities/hatched' },
          { text: 'Glass', link: '/utilities/glass' },
          { text: 'Join', link: '/utilities/join' },
          { text: 'Radius', link: '/utilities/radius' },
        ],
      },
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/ok-98/null-kit' },
    ],

    footer: {
      message: 'NULL//CORE · null-kit · CSS-only · No radii were harmed.',
    },
  },
})
