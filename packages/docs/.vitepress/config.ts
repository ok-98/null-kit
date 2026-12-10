import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'null-kit',
  description: 'CSS-only design system — Tailwind v4 plugin. Brutalist. Cyberpunk. Zero radii.',
  base: '/null-kit/',
  srcDir: 'src',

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
      { text: 'Components', link: '/components/' },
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
        link: '/components/',
        items: [
          { text: 'Accordion', link: '/components/accordion' },
          { text: 'Alert', link: '/components/alert' },
          { text: 'Avatar', link: '/components/avatar' },
          { text: 'Badge', link: '/components/badge' },
          { text: 'Breadcrumb', link: '/components/breadcrumb' },
          { text: 'Button', link: '/components/button' },
          { text: 'Checkbox', link: '/components/checkbox' },
          { text: 'Divider', link: '/components/divider' },
          { text: 'Dropdown', link: '/components/dropdown' },
          { text: 'FAB', link: '/components/fab' },
          { text: 'Input', link: '/components/input' },
          { text: 'Loading', link: '/components/loading' },
          { text: 'Modal', link: '/components/modal' },
          { text: 'Panel + Labelbar', link: '/components/panel' },
          { text: 'Progress', link: '/components/progress' },
          { text: 'Radio', link: '/components/radio' },
          { text: 'Rating', link: '/components/rating' },
          { text: 'Select', link: '/components/select' },
          { text: 'Skeleton', link: '/components/skeleton' },
          { text: 'Stat', link: '/components/stat' },
          { text: 'Table', link: '/components/table' },
          { text: 'Tabs', link: '/components/tabs' },
          { text: 'Tag + Cap', link: '/components/tag' },
          { text: 'Toggle', link: '/components/toggle' },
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
