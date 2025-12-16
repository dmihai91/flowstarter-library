import express from 'express';
import cors from 'cors';
import * as path from 'path';
import * as fs from 'fs';
import { fileURLToPath } from 'url';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const TEMPLATES_DIR = path.resolve(__dirname, '../../');

const PORT = process.env.HTTP_PORT || 3001;
const HOST = process.env.HTTP_HOST || '0.0.0.0';
const CORS_ORIGIN = process.env.CORS_ORIGIN || '*';

export async function startHttpServer(server: McpServer) {
  const app = express();

  // CORS configuration
  app.use(cors({
    origin: CORS_ORIGIN,
    credentials: true,
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  }));

  // Parse JSON bodies ONLY for non-MCP endpoints
  // The MCP endpoint needs raw body access for StreamableHTTP transport
  app.use((req, res, next) => {
    if (req.path === '/mcp') {
      // Skip body parsing for MCP endpoint
      next();
    } else {
      // Parse JSON for other endpoints
      express.json()(req, res, next);
    }
  });

  // Serve static files from public directory (showcase app)
  const publicDir = path.join(__dirname, '../public');
  if (fs.existsSync(publicDir)) {
    app.use(express.static(publicDir));
  }

  // Health check endpoint
  app.get('/health', (req, res) => {
    res.json({
      status: 'healthy',
      service: 'flowstarter-mcp-server',
      version: '1.0.0',
      transport: 'streamable-http'
    });
  });

  // Template image endpoints
  app.get('/api/templates/:slug/thumbnail', (req, res) => {
    const { slug } = req.params;
    const imagePath = path.join(TEMPLATES_DIR, slug, 'thumbnail.png');
    
    if (fs.existsSync(imagePath)) {
      res.sendFile(imagePath);
    } else {
      res.status(404).json({ error: 'Thumbnail not found' });
    }
  });

  app.get('/api/templates/:slug/preview', (req, res) => {
    const { slug } = req.params;
    const imagePath = path.join(TEMPLATES_DIR, slug, 'preview.png');
    
    if (fs.existsSync(imagePath)) {
      res.sendFile(imagePath);
    } else {
      res.status(404).json({ error: 'Preview not found' });
    }
  });

  // Create transport once (stateless mode - no session management)
  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: undefined, // Stateless mode
  });

  // Connect server to transport
  await server.connect(transport);

  // MCP endpoint with Streamable HTTP transport
  app.post('/mcp', async (req, res) => {
    console.error(`[HTTP] Incoming request from ${req.ip}`);

    try {
      // Handle the HTTP request with the transport
      await transport.handleRequest(req, res);
    } catch (error) {
      console.error('[HTTP] Error handling MCP request:', error);
      if (!res.headersSent) {
        res.status(500).json({
          error: 'Internal server error',
          message: error instanceof Error ? error.message : 'Unknown error'
        });
      }
    }
  });

  // Also handle GET requests (for SSE)
  app.get('/mcp', async (req, res) => {
    console.error(`[HTTP] Incoming GET request from ${req.ip}`);
    try {
      await transport.handleRequest(req, res);
    } catch (error) {
      console.error('[HTTP] Error handling MCP GET request:', error);
      if (!res.headersSent) {
        res.status(500).json({
          error: 'Internal server error',
          message: error instanceof Error ? error.message : 'Unknown error'
        });
      }
    }
  });

  // SPA fallback - serve index.html for all other routes
  app.get('*', (req, res) => {
    // Skip API routes
    if (req.path.startsWith('/api/') || req.path === '/mcp' || req.path === '/health') {
      return res.status(404).json({ error: 'Not found' });
    }
    
    const indexPath = path.join(publicDir, 'index.html');
    if (fs.existsSync(indexPath)) {
      res.sendFile(indexPath);
    } else {
      res.status(404).send('Showcase app not built');
    }
  });

  // Start server
  return new Promise<void>((resolve) => {
    app.listen(Number(PORT), HOST, () => {
      console.error(`✓ HTTP server running on http://${HOST}:${PORT}`);
      console.error(`✓ MCP endpoint: http://${HOST}:${PORT}/mcp`);
      console.error(`✓ Health check: http://${HOST}:${PORT}/health`);
      console.error(`✓ Showcase app: http://${HOST}:${PORT}/`);
      console.error(`✓ CORS origin: ${CORS_ORIGIN}`);
      resolve();
    });
  });
}
