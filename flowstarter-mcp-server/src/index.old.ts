#!/usr/bin/env node
import 'dotenv/config';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import * as path from 'path';
import { fileURLToPath } from 'url';
import { TemplateFetcher } from './utils/template-fetcher.js';
import { listTemplates } from './tools/list.js';
import { getTemplateDetails, GetTemplateDetailsSchema } from './tools/details.js';
import { scaffoldTemplate, ScaffoldTemplateSchema } from './tools/scaffold.js';
import { searchTemplates, SearchTemplatesSchema } from './tools/search.js';
import { verifyAuth, isAuthRequired, isClerkConfigured, checkUserPermissions, AuthContext } from './utils/auth.js';
import { z } from 'zod';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Templates directory is one level up from the server directory
const TEMPLATES_DIR = path.resolve(__dirname, '../../');

async function main() {
  console.error('Starting Flowstarter MCP Server...');
  console.error(`Templates directory: ${TEMPLATES_DIR}`);

  // Check if authentication is configured
  const authEnabled = isAuthRequired();
  const clerkConfigured = isClerkConfigured();

  if (!clerkConfigured) {
    console.error('❌ ERROR: Clerk authentication is required but not configured!');
    console.error('Please set CLERK_SECRET_KEY and CLERK_PUBLISHABLE_KEY in .env');
    process.exit(1);
  }

  console.error('✓ Clerk authentication configured and required for all requests');

  // Initialize template fetcher
  const fetcher = new TemplateFetcher(TEMPLATES_DIR);
  await fetcher.initialize();

  // Create MCP server
  const server = new McpServer({
    name: 'flowstarter-templates',
    version: '1.0.0',
  });

  // Helper function to verify auth for each tool call
  async function verifyToolAuth(args: any, toolName: string): Promise<{ success: true; authContext: AuthContext } | { success: false; error: any }> {
    // Authentication is ALWAYS required
    // Extract session token from request metadata or arguments
    const sessionToken = (args as any)?._sessionToken;

    if (!sessionToken) {
      return {
        success: false,
        error: {
          content: [{
            type: 'text',
            text: JSON.stringify({
              error: 'Unauthorized: Authentication required. Please provide a valid Clerk session token.',
              statusCode: 401,
              code: 'UNAUTHORIZED'
            }),
          }],
          isError: true,
        }
      };
    }

    // Verify authentication
    const authContext = await verifyAuth(sessionToken);

    if (!authContext.isAuthenticated) {
      return {
        success: false,
        error: {
          content: [{
            type: 'text',
            text: JSON.stringify({
              error: 'Unauthorized: Invalid or expired session token.',
              statusCode: 401,
              code: 'INVALID_TOKEN'
            }),
          }],
          isError: true,
        }
      };
    }

    // Check user permissions
    const permissionCheck = await checkUserPermissions(authContext.userId!);

    if (!permissionCheck.hasPermission) {
      return {
        success: false,
        error: {
          content: [{
            type: 'text',
            text: JSON.stringify({
              error: `Forbidden: ${permissionCheck.error || 'You do not have permission to access this resource.'}`,
              statusCode: 403,
              code: 'FORBIDDEN'
            }),
          }],
          isError: true,
        }
      };
    }

    console.error(`✓ Authenticated request from user: ${authContext.userId}`);
    console.error(`  Email: ${authContext.user?.email}`);
    console.error(`  Tool: ${toolName}`);

    return { success: true, authContext };
  }

  // Register tools using the new API
  // Note: We need to accept _sessionToken in each tool's schema

  // list_templates tool
  server.tool(
    'list_templates',
    'List all available Flowstarter templates with metadata',
    { _sessionToken: z.string().optional() },
    async (args) => {
      const authResult = await verifyToolAuth(args, 'list_templates');
      if (!authResult.success) return authResult.error;

      const result = await listTemplates(fetcher);
      return {
        content: [{
          type: 'text',
          text: JSON.stringify(result, null, 2),
        }],
      };
    }
  );

  // get_template_details tool
  server.tool(
    'get_template_details',
    'Get comprehensive details about a specific template',
    {
      slug: z.string().describe('The template slug (e.g., local-business-pro)'),
      _sessionToken: z.string().optional()
    },
    async (args) => {
      const authResult = await verifyToolAuth(args, 'get_template_details');
      if (!authResult.success) return authResult.error;

      const validated = GetTemplateDetailsSchema.parse(args);
      const result = await getTemplateDetails(validated, fetcher);
      return {
        content: [{
          type: 'text',
          text: JSON.stringify(result, null, 2),
        }],
      };
    }
  );

  // scaffold_template tool
  server.tool(
    'scaffold_template',
    'Get complete file structure and contents for scaffolding a template in the editor',
    {
      slug: z.string().describe('The template slug to scaffold (e.g., local-business-pro)'),
      _sessionToken: z.string().optional()
    },
    async (args) => {
      const authResult = await verifyToolAuth(args, 'scaffold_template');
      if (!authResult.success) return authResult.error;

      const validated = ScaffoldTemplateSchema.parse(args);
      const result = await scaffoldTemplate(validated, fetcher, TEMPLATES_DIR);
      return {
        content: [{
          type: 'text',
          text: JSON.stringify(result, null, 2),
        }],
      };
    }
  );

  // search_templates tool
  server.tool(
    'search_templates',
    'Search templates by keywords, category, or use case',
    {
      query: z.string().describe('Search query to match against template names, descriptions, and use cases'),
      _sessionToken: z.string().optional()
    },
    async (args) => {
      const authResult = await verifyToolAuth(args, 'search_templates');
      if (!authResult.success) return authResult.error;

      const validated = SearchTemplatesSchema.parse(args);
      const result = await searchTemplates(validated, fetcher);
      return {
        content: [{
          type: 'text',
          text: JSON.stringify(result, null, 2),
        }],
      };
    }
  );

  // Connect to stdio transport
  const transport = new StdioServerTransport();
  await server.connect(transport);

  console.error('Flowstarter MCP Server is running');
}

main().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});
