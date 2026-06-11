import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { COMPONENTS, TOKEN_GROUPS } from './catalog.js';

export function registerTools(server: McpServer): void {
  server.registerTool(
    'get_component',
    {
      description: 'Get full details for a null-kit component: all CSS custom properties with defaults, every variant and modifier class, and a usage HTML example.',
      inputSchema: { name: z.string().describe('Component name (e.g. "button", "badge", "card", "modal")') },
    },
    async ({ name }) => {
      const component = COMPONENTS.find(
        (c) => c.name.toLowerCase() === name.toLowerCase()
      );
      if (!component) {
        const names = COMPONENTS.map((c) => c.name).join(', ');
        return {
          content: [
            {
              type: 'text' as const,
              text: `Component "${name}" not found. Available components: ${names}`,
            },
          ],
          isError: true,
        };
      }
      return {
        content: [
          {
            type: 'text' as const,
            text: JSON.stringify(component, null, 2),
          },
        ],
      };
    }
  );

  server.registerTool(
    'get_token_group',
    {
      description: 'Get all design tokens in a group with their values and semantic descriptions.',
      inputSchema: {
        group: z
          .enum(['accents', 'concrete', 'semantic', 'shadows', 'fonts'])
          .describe(
            'Token group: "accents" (fixed brand colors), "concrete" (neutral ramp), "semantic" (theme-dependent tokens), "shadows" (slab shadow system), "fonts" (font family vars)'
          ),
      },
    },
    async ({ group }) => {
      const tokenGroup = TOKEN_GROUPS.find((g) => g.group === group);
      if (!tokenGroup) {
        return {
          content: [
            {
              type: 'text' as const,
              text: `Token group "${group}" not found. Valid groups: accents, concrete, semantic, shadows, fonts`,
            },
          ],
          isError: true,
        };
      }
      return {
        content: [
          {
            type: 'text' as const,
            text: JSON.stringify(tokenGroup, null, 2),
          },
        ],
      };
    }
  );
}
