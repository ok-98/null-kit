# AI Coding Assistants

[`null-kit-mcp`](https://www.npmjs.com/package/null-kit-mcp) is an MCP server that gives AI coding assistants the null-kit component catalog and design tokens. With it, an assistant writes null-kit markup with real class names and tokens instead of guessing.

It needs Node.js 18 or later.

## Setup

### Claude Code

From the command line:

```bash
claude mcp add null-kit -- npx null-kit-mcp
```

Or in `~/.claude/settings.json` (all projects) or a project's `.claude/settings.json`:

```json
{
  "mcpServers": {
    "null-kit": { "command": "npx", "args": ["null-kit-mcp"] }
  }
}
```

### Other MCP clients

Run `npx null-kit-mcp` as a stdio server.

## Resources

The assistant can read these resources:

| URI | Contents |
|---|---|
| `null-kit://components` | Every component with its classes, variants, modifiers and CSS custom properties |
| `null-kit://utilities` | Every utility class (colors, glitch, scanlines, hatched, join, glass, radius) with usage notes |
| `null-kit://tokens` | All design tokens: accent colors, concrete neutral ramp, semantic theme tokens, slab shadows, fonts |

## Tools

The assistant can call these tools:

| Tool | Input | Returns |
|---|---|---|
| `get_component` | `name`, e.g. `"button"`, `"modal"`, `"glitch"` | All CSS custom properties with defaults, every variant and modifier class, and a usage example |
| `get_token_group` | `group`: `accents`, `concrete`, `semantic`, `shadows` or `fonts` | The group's tokens with values and descriptions |
