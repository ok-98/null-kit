import '../src/global.css'

import type { Preview } from '@storybook/react'

const preview: Preview = {
  globalTypes: {
    theme: {
      name: 'Theme',
      description: 'null-kit color theme',
      defaultValue: 'dark',
      toolbar: {
        icon: 'circlehollow',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, ctx) => {
      // Inject Google Fonts once — null-kit plugin strips @import rules to avoid
      // postcss-js URL mangling, so we load them here instead.
      if (!document.getElementById('null-kit-fonts')) {
        const link = document.createElement('link')
        link.id = 'null-kit-fonts'
        link.rel = 'stylesheet'
        link.href =
          'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap'
        document.head.appendChild(link)
      }
      document.documentElement.dataset['theme'] = ctx.globals['theme'] ?? 'dark'
      return Story()
    },
  ],
  parameters: {
    layout: 'centered',
    backgrounds: { disable: true },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
}

export default preview
