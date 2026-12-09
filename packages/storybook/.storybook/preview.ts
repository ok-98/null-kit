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
