import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'

import { COMPONENTS, TOKEN_GROUPS, UTILITIES } from './catalog.js'

export function registerResources(server: McpServer): void {
  server.registerResource(
    'components',
    'null-kit://components',
    {
      description:
        'All null-kit components with their CSS classes, variants, modifiers, and CSS custom properties',
    },
    async (_uri) => ({
      contents: [
        {
          uri: 'null-kit://components',
          text: JSON.stringify(COMPONENTS, null, 2),
          mimeType: 'application/json',
        },
      ],
    })
  )

  server.registerResource(
    'utilities',
    'null-kit://utilities',
    {
      description:
        'All null-kit utility classes (colors, glitch, scanlines, hatched, join, glass, radius) with usage notes',
    },
    async (_uri) => ({
      contents: [
        {
          uri: 'null-kit://utilities',
          text: JSON.stringify(UTILITIES, null, 2),
          mimeType: 'application/json',
        },
      ],
    })
  )

  server.registerResource(
    'tokens',
    'null-kit://tokens',
    {
      description:
        'All null-kit design tokens: accent colors, concrete neutral ramp, semantic theme tokens, slab shadows, and font families',
    },
    async (_uri) => ({
      contents: [
        {
          uri: 'null-kit://tokens',
          text: JSON.stringify(TOKEN_GROUPS, null, 2),
          mimeType: 'application/json',
        },
      ],
    })
  )
}
