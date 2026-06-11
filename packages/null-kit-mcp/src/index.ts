import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { registerResources } from './resources.js';
import { registerTools } from './tools.js';

const server = new McpServer({
  name: 'null-kit',
  version: '0.0.1',
});

registerResources(server);
registerTools(server);

await server.connect(new StdioServerTransport());
