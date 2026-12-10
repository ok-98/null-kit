import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { z } from 'zod'

import { COMPONENTS, TOKEN_GROUPS, UTILITIES } from './catalog.js'

const ENTRIES = [...COMPONENTS, ...UTILITIES]

export function registerTools(server: McpServer): void {
  server.registerTool(
    'get_component',
    {
      description:
        'Get full details for a null-kit component or utility: all CSS custom properties with defaults, every variant and modifier class, and a usage HTML example.',
      inputSchema: {
        name: z
          .string()
          .describe('Component or utility name (e.g. "button", "badge", "modal", "glitch", "join")'),
      },
    },
    async ({ name }) => {
      const component = ENTRIES.find((c) => c.name.toLowerCase() === name.toLowerCase())
      if (!component) {
        const names = ENTRIES.map((c) => c.name).join(', ')
        return {
          content: [
            {
              type: 'text' as const,
              text: `Component "${name}" not found. Available components: ${names}`,
            },
          ],
          isError: true,
        }
      }
      return {
        content: [
          {
            type: 'text' as const,
            text: JSON.stringify(component, null, 2),
          },
        ],
      }
    }
  )

  server.registerTool(
    'get_token_group',
    {
      description: 'Get all design tokens in a group with their values and semantic descriptions.',
      inputSchema: {
        group: z
          .enum(['accents', 'concrete', 'semantic', 'shadows', 'fonts'])
          .describe(
            'Token group: "semantic" (theme-dependent tokens; their "tailwind" field is the utility name to use in markup, e.g. bg-primary), "shadows" (slab shadow system), "accents" and "concrete" (raw palette for themes and component CSS only, never in markup), "fonts" (font family vars)'
          ),
      },
    },
    async ({ group }) => {
      const tokenGroup = TOKEN_GROUPS.find((g) => g.group === group)
      return {
        content: [
          {
            type: 'text' as const,
            text: JSON.stringify(tokenGroup, null, 2),
          },
        ],
      }
    }
  )
}
