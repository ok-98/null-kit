import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'null-kit',
  description: 'CSS-only design system — Tailwind v4 plugin. Brutalist. Cyberpunk. Zero radii.',
  base: '/',

  head: [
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
      { text: 'Components', link: '/components/button' },
    ],

    sidebar: [
      {
        text: 'Introduction',
        items: [
          { text: 'Getting Started', link: '/getting-started' },
          { text: 'Design Tokens', link: '/design-tokens' },
        ],
      },
      {
        text: 'Components',
        items: [
          { text: 'Button', link: '/components/button' },
          { text: 'Badge', link: '/components/badge' },
          { text: 'Tag + Cap', link: '/components/tag' },
          { text: 'Input', link: '/components/input' },
          { text: 'Panel + Labelbar', link: '/components/panel' },
          { text: 'Alert', link: '/components/alert' },
          { text: 'Avatar', link: '/components/avatar' },
          { text: 'Modal', link: '/components/modal' },
          { text: 'Meter', link: '/components/meter' },
          { text: 'Table', link: '/components/table' },
        ],
      },
      {
        text: 'Utilities',
        items: [
          { text: 'Glitch + Stroke', link: '/utilities/glitch' },
          { text: 'Scanlines + Noise', link: '/utilities/scanlines' },
          { text: 'Hatched', link: '/utilities/hatched' },
          { text: 'Glass', link: '/utilities/glass' },
          { text: 'Join', link: '/utilities/join' },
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
