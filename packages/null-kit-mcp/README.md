# null-kit-mcp

MCP server for the [null-kit](https://www.npmjs.com/package/null-kit) design system. It gives AI coding assistants the component catalog and design tokens, so they write null-kit markup with real class names and tokens.

**null-kit docs:** https://ok-98.github.io/null-kit/

## Setup

Claude Code, in `~/.claude/settings.json` or a project's `.claude/settings.json`:

```json
{
  "mcpServers": {
    "null-kit": { "command": "npx", "args": ["null-kit-mcp"] }
  }
}
```

Or from the command line:

```bash
claude mcp add null-kit -- npx null-kit-mcp
```

Any other MCP client: run `npx null-kit-mcp` as a stdio server.

## Resources

| URI | Contents |
|---|---|
| `null-kit://components` | Every component with its classes, variants, modifiers and CSS custom properties |
| `null-kit://utilities` | Every utility class (colors, glitch, scanlines, hatched, join, glass, radius) with usage notes |
| `null-kit://tokens` | All design tokens: accent colors, concrete neutral ramp, semantic theme tokens, slab shadows, fonts |

## Tools

| Tool | Input | Returns |
|---|---|---|
| `get_component` | `name`, e.g. `"button"`, `"modal"`, `"glitch"` | All CSS custom properties with defaults, every variant and modifier class, and a usage example |
| `get_token_group` | `group`: `accents`, `concrete`, `semantic`, `shadows` or `fonts` | The group's tokens with values and descriptions |

## Requirements

Node.js 18 or later.

## License

MIT
