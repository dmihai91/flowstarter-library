import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import * as path from 'path';
import { fileURLToPath } from 'url';
import { TemplateFetcher } from './utils/template-fetcher.js';
import { listTemplates } from './tools/list.js';
import { getTemplateDetails, GetTemplateDetailsSchema } from './tools/details.js';
import { scaffoldTemplate, ScaffoldTemplateSchema } from './tools/scaffold.js';
import { searchTemplates, SearchTemplatesSchema } from './tools/search.js';
import { cloneTemplate, CloneTemplateSchema } from './tools/clone.js';
import { getProjectDetails, GetProjectSchema, getUserProjects, GetUserProjectsSchema } from './tools/project.js';
import { verifyAuth, checkUserPermissions, AuthContext } from './utils/auth.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Templates directory is in ../../templates relative to the build directory
const TEMPLATES_DIR = path.resolve(__dirname, '../../templates');

// Helper function to verify auth for each tool call
async function verifyToolAuth(args: any, toolName: string): Promise<{ success: true; authContext: AuthContext } | { success: false; error: any }> {
  // Skip authentication if disabled
  if (process.env.DISABLE_AUTH === 'true') {
    return {
      success: true,
      authContext: {
        userId: 'dev-user',
        sessionId: 'dev-session',
        isAuthenticated: true,
        user: { id: 'dev-user', email: 'dev@local.test' }
      }
    };
  }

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

  // Check user permissions (skip if auth is disabled)
  if (process.env.DISABLE_AUTH !== 'true') {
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
  }

  console.error(`✓ Authenticated request from user: ${authContext.userId}`);
  console.error(`  Email: ${authContext.user?.email}`);
  console.error(`  Tool: ${toolName}`);

  return { success: true, authContext };
}

export async function createMcpServer(): Promise<{ server: McpServer; fetcher: TemplateFetcher }> {
  console.error('Starting Flowstarter MCP Server...');
  console.error(`Templates directory: ${TEMPLATES_DIR}`);

  // Initialize template fetcher
  const fetcher = new TemplateFetcher(TEMPLATES_DIR);
  await fetcher.initialize();

  // Create MCP server
  const server = new McpServer({
    name: 'flowstarter-templates',
    version: '1.0.0',
  });

  // Register tools using the new API
  // Note: We need to accept _sessionToken in each tool's schema

  // list_templates tool
  server.tool(
    'list_templates',
    'List all available Flowstarter templates with metadata',
    { _sessionToken: z.string().optional() } as any,
    async (args: any) => {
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
    } as any,
    async (args: any) => {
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
    } as any,
    async (args: any) => {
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
    } as any,
    async (args: any) => {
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

  // clone_template tool
  server.tool(
    'clone_template',
    'Clone a template with customizations and prepare it for the coding agent',
    {
      slug: z.string().describe('The template slug to clone (e.g., local-business-pro)'),
      projectName: z.string().describe('Name for the new project'),
      projectDescription: z.string().optional().describe('Optional description for the project'),
      customizations: z.record(z.unknown()).optional().describe('Optional customization parameters'),
      _sessionToken: z.string().optional()
    } as any,
    async (args: any) => {
      const authResult = await verifyToolAuth(args, 'clone_template');
      if (!authResult.success) return authResult.error;

      const validated = CloneTemplateSchema.parse(args);
      const result = await cloneTemplate(validated, fetcher, TEMPLATES_DIR);
      return {
        content: [{
          type: 'text',
          text: JSON.stringify(result, null, 2),
        }],
      };
    }
  );

  // get_project tool
  server.tool(
    'get_project',
    'Get detailed information about a specific project from Supabase',
    {
      projectId: z.string().describe('The unique ID of the project to retrieve'),
      _sessionToken: z.string().optional()
    } as any,
    async (args: any) => {
      const authResult = await verifyToolAuth(args, 'get_project');
      if (!authResult.success) return authResult.error;

      const validated = GetProjectSchema.parse(args);
      const result = await getProjectDetails(validated);
      return {
        content: [{
          type: 'text',
          text: JSON.stringify(result, null, 2),
        }],
      };
    }
  );

  // get_user_projects tool
  server.tool(
    'get_user_projects',
    'Get all projects for a specific user',
    {
      userId: z.string().describe('The user ID to retrieve projects for'),
      _sessionToken: z.string().optional()
    } as any,
    async (args: any) => {
      const authResult = await verifyToolAuth(args, 'get_user_projects');
      if (!authResult.success) return authResult.error;

      const validated = GetUserProjectsSchema.parse(args);
      const result = await getUserProjects(validated);
      return {
        content: [{
          type: 'text',
          text: JSON.stringify(result, null, 2),
        }],
      };
    }
  );

  return { server, fetcher };
}
