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
          { value: 'neon', title: 'Neon' },
          { value: 'neon-dark', title: 'Neon Dark' },
          { value: 'mono', title: 'Mono' },
          { value: 'mono-dark', title: 'Mono Dark' },
          { value: 'ash', title: 'Ash' },
          { value: 'ash-dark', title: 'Ash Dark' },
          { value: 'ice', title: 'Ice' },
          { value: 'ice-dark', title: 'Ice Dark' },
          { value: 'phosphor', title: 'Phosphor' },
          { value: 'phosphor-dark', title: 'Phosphor Dark' },
          { value: 'hazard', title: 'Hazard' },
          { value: 'hazard-dark', title: 'Hazard Dark' },
          { value: 'retro', title: 'Retro' },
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
