#!/usr/bin/env node
import 'dotenv/config';
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';
import * as path from 'path';
import { fileURLToPath } from 'url';
import { TemplateFetcher } from './utils/template-fetcher.js';
import { listTemplates } from './tools/list.js';
import { getTemplateDetails, GetTemplateDetailsSchema } from './tools/details.js';
import { scaffoldTemplate, ScaffoldTemplateSchema } from './tools/scaffold.js';
import { searchTemplates, SearchTemplatesSchema } from './tools/search.js';
import { verifyAuth, isAuthRequired, AuthContext } from './utils/auth.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Templates directory is one level up from the server directory
const TEMPLATES_DIR = path.resolve(__dirname, '../../');

async function main() {
  console.error('Starting Flowstarter MCP Server...');
  console.error(`Templates directory: ${TEMPLATES_DIR}`);
  
  // Check if authentication is enabled
  const authEnabled = isAuthRequired();
  if (authEnabled) {
    console.error('✓ Clerk authentication enabled');
  } else {
    console.error('⚠ Running without authentication (Clerk keys not configured)');
  }

  // Initialize template fetcher
  const fetcher = new TemplateFetcher(TEMPLATES_DIR);
  await fetcher.initialize();

  // Create MCP server
  const server = new Server(
    {
      name: 'flowstarter-templates',
      version: '1.0.0',
    },
    {
      capabilities: {
        tools: {},
      },
    }
  );

  // List available tools
  server.setRequestHandler(ListToolsRequestSchema, async () => {
    return {
      tools: [
        {
          name: 'list_templates',
          description: 'List all available Flowstarter templates with metadata',
          inputSchema: {
            type: 'object',
            properties: {},
          },
        },
        {
          name: 'get_template_details',
          description: 'Get comprehensive details about a specific template',
          inputSchema: {
            type: 'object',
            properties: {
              slug: {
                type: 'string',
                description: 'The template slug (e.g., local-business-pro)',
              },
            },
            required: ['slug'],
          },
        },
        {
          name: 'scaffold_template',
          description: 'Get complete file structure and contents for scaffolding a template in the editor',
          inputSchema: {
            type: 'object',
            properties: {
              slug: {
                type: 'string',
                description: 'The template slug to scaffold (e.g., local-business-pro)',
              },
            },
            required: ['slug'],
          },
        },
        {
          name: 'search_templates',
          description: 'Search templates by keywords, category, or use case',
          inputSchema: {
            type: 'object',
            properties: {
              query: {
                type: 'string',
                description: 'Search query to match against template names, descriptions, and use cases',
              },
            },
            required: ['query'],
          },
        },
      ],
    };
  });

  // Handle tool calls
  server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;

    // Check authentication if enabled
    let authContext: AuthContext = {
      userId: null,
      sessionId: null,
      isAuthenticated: false
    };

    if (authEnabled) {
      // Extract session token from request metadata or arguments
      const sessionToken = (args as any)?._sessionToken || (request as any).meta?.sessionToken;
      authContext = await verifyAuth(sessionToken);

      if (!authContext.isAuthenticated) {
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify({ 
                error: 'Authentication required. Please provide a valid Clerk session token.',
                authRequired: true
              }),
            },
          ],
          isError: true,
        };
      }

      console.error(`✓ Authenticated request from user: ${authContext.userId}`);
    }

    try {
      switch (name) {
        case 'list_templates': {
          const result = await listTemplates(fetcher);
          return {
            content: [
              {
                type: 'text',
                text: JSON.stringify(result, null, 2),
              },
            ],
          };
        }

        case 'get_template_details': {
          const validated = GetTemplateDetailsSchema.parse(args);
          const result = await getTemplateDetails(validated, fetcher);
          return {
            content: [
              {
                type: 'text',
                text: JSON.stringify(result, null, 2),
              },
            ],
          };
        }

        case 'scaffold_template': {
          const validated = ScaffoldTemplateSchema.parse(args);
          const result = await scaffoldTemplate(validated, fetcher, TEMPLATES_DIR);
          return {
            content: [
              {
                type: 'text',
                text: JSON.stringify(result, null, 2),
              },
            ],
          };
        }

        case 'search_templates': {
          const validated = SearchTemplatesSchema.parse(args);
          const result = await searchTemplates(validated, fetcher);
          return {
            content: [
              {
                type: 'text',
                text: JSON.stringify(result, null, 2),
              },
            ],
          };
        }

        default:
          throw new Error(`Unknown tool: ${name}`);
      }
    } catch (error) {
      console.error(`Error executing tool ${name}:`, error);
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify({ error: String(error) }),
          },
        ],
        isError: true,
      };
    }
  });

  // Connect to stdio transport
  const transport = new StdioServerTransport();
  await server.connect(transport);

  console.error('Flowstarter MCP Server is running');
}

main().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});
