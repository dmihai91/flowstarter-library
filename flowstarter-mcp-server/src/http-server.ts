import express from 'express';
import cors from 'cors';
import * as path from 'path';
import * as fs from 'fs';
import { fileURLToPath } from 'url';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const TEMPLATES_DIR = path.resolve(__dirname, '../../templates');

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

  // Create transport once (stateless mode - no session management)
  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: undefined, // Stateless mode
  });

  // Connect server to transport
  await server.connect(transport);

  // MCP endpoint with Streamable HTTP transport - MUST come before static files
  app.post('/mcp', async (req, res) => {
    console.error(`[HTTP] Incoming POST request from ${req.ip}`);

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

  // Serve static files from public directory (showcase app)
  const publicDir = path.join(__dirname, '../public');
  console.error(`[HTTP] Checking for public directory at: ${publicDir}`);
  if (fs.existsSync(publicDir)) {
    console.error(`[HTTP] ✓ Public directory found, serving static files`);
    app.use(express.static(publicDir));
  } else {
    console.error(`[HTTP] ✗ Public directory not found`);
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
    const theme = req.query.theme as string;
    
    let filename = 'thumbnail.png';
    if (theme === 'light') {
      filename = 'thumbnail-light.png';
    } else if (theme === 'dark') {
      filename = 'thumbnail-dark.png';
    }

    // Try specific theme file first
    let imagePath = path.join(TEMPLATES_DIR, slug, filename);
    
    if (!fs.existsSync(imagePath)) {
      // Fallback to default thumbnail.png if specific theme not found
      imagePath = path.join(TEMPLATES_DIR, slug, 'thumbnail.png');
    }
    
    if (fs.existsSync(imagePath)) {
      res.sendFile(imagePath);
    } else {
      res.status(404).json({ error: 'Thumbnail not found' });
    }
  });

  app.get('/api/templates/:slug/preview', (req, res) => {
    const { slug } = req.params;
    const theme = req.query.theme as string;
    
    console.error(`[HTTP] Preview request: slug=${slug}, theme=${theme}`);
    console.error(`[HTTP] TEMPLATES_DIR: ${TEMPLATES_DIR}`);
    
    let filename = 'preview.png';
    if (theme === 'light') {
      filename = 'preview-light.png';
    } else if (theme === 'dark') {
      filename = 'preview-dark.png';
    }

    let imagePath = path.join(TEMPLATES_DIR, slug, filename);
    console.error(`[HTTP] Checking path: ${imagePath}`);
    console.error(`[HTTP] Path exists: ${fs.existsSync(imagePath)}`);
    
    if (!fs.existsSync(imagePath)) {
       // Fallback
       imagePath = path.join(TEMPLATES_DIR, slug, 'preview.png');
       console.error(`[HTTP] Fallback path: ${imagePath}`);
       console.error(`[HTTP] Fallback exists: ${fs.existsSync(imagePath)}`);
    }
    
    if (fs.existsSync(imagePath)) {
      console.error(`[HTTP] Sending file: ${imagePath}`);
      res.sendFile(imagePath);
    } else {
      console.error(`[HTTP] File not found: ${imagePath}`);
      res.status(404).json({ error: 'Preview not found' });
    }
  });

  // Live template preview - serve template HTML with iframe-friendly settings
  app.get('/api/templates/:slug/live', (req, res) => {
    const { slug } = req.params;
    const templateDir = path.join(TEMPLATES_DIR, slug);
    const distDir = path.join(templateDir, '.vinxi/build/client');
    const indexPath = path.join(distDir, 'index.html');
    
    // Check if template is built
    if (!fs.existsSync(distDir) || !fs.existsSync(indexPath)) {
      return res.status(503).send(`
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <title>Template Not Built</title>
            <style>
              body { 
                font-family: system-ui, sans-serif; 
                display: flex; 
                align-items: center; 
                justify-content: center; 
                height: 100vh; 
                margin: 0;
                background: #0f172a;
                color: #e2e8f0;
              }
              .container { text-align: center; max-width: 500px; padding: 2rem; }
              h1 { font-size: 1.5rem; margin-bottom: 1rem; color: #f87171; }
              p { margin-bottom: 1rem; color: #94a3b8; line-height: 1.6; }
              code { background: #1e293b; padding: 0.25rem 0.5rem; border-radius: 0.25rem; font-size: 0.875rem; }
            </style>
          </head>
          <body>
            <div class="container">
              <h1>⚠️ Template Not Built</h1>
              <p>The template <strong>${slug}</strong> needs to be built before preview.</p>
              <p>Run: <code>cd templates/${slug} && bun install && bun build</code></p>
            </div>
          </body>
        </html>
      `);
    }

    // Read and rewrite the HTML to use correct asset paths
    let html = fs.readFileSync(indexPath, 'utf-8');
    
    // Rewrite asset paths to include the template slug
    html = html.replace(/(\/assets\/)/g, `/api/templates/${slug}/assets/`);
    html = html.replace(/\/manifest\.js/g, `/api/templates/${slug}/manifest.js`);
    
    // Inject basepath for TanStack Router to work correctly in iframe
    const basepathScript = `<script>window.__BASEPATH__ = '';</script>`;
    html = html.replace('<head>', `<head>${basepathScript}`);
    
    res.setHeader('Content-Type', 'text/html');
    res.send(html);
  });

  // Serve template static assets (handle both /assets/* and root level files)
  app.use('/api/templates/:slug', (req, res, next) => {
    const { slug } = req.params;
    
    // Skip if it's a specific endpoint
    if (req.path.endsWith('/live') || req.path.endsWith('/thumbnail') || req.path.endsWith('/preview')) {
      return next();
    }
    
    const templateDir = path.join(TEMPLATES_DIR, slug);
    const assetsDir = path.join(templateDir, '.vinxi/build/client');
    
    if (fs.existsSync(assetsDir)) {
      // req.path already has the base route removed by Express
      // e.g., for '/api/templates/slug/assets/file.js', req.path will be '/assets/file.js'
      const filePath = req.path.startsWith('/') ? req.path : '/' + req.path;
      const fullPath = path.join(assetsDir, filePath);
      
      if (fs.existsSync(fullPath) && fs.statSync(fullPath).isFile()) {
        res.sendFile(fullPath);
      } else {
        res.status(404).send(`Asset not found: ${filePath}`);
      }
    } else {
      res.status(404).send('Template not built');
    }
  });

  // Direct template preview routes
  // This allows templates to work with their client-side routing from root
  app.get('/:slug', (req, res, next) => {
    const { slug } = req.params;
    const templateDir = path.join(TEMPLATES_DIR, slug);
    const assetsDir = path.join(templateDir, '.vinxi/build/client');
    
    // Check if this is actually a template directory
    if (!fs.existsSync(templateDir) || !fs.statSync(templateDir).isDirectory()) {
      return next(); // Not a template, continue to showcase app
    }
    
    // Serve index.html for the template with rewritten asset paths
    const indexPath = path.join(assetsDir, 'index.html');
    if (fs.existsSync(indexPath)) {
      let html = fs.readFileSync(indexPath, 'utf-8');
      // Rewrite asset paths to include template slug
      html = html.replace(/src="\/assets\//g, `src="/${slug}/assets/`);
      html = html.replace(/href="\/assets\//g, `href="/${slug}/assets/`);
      html = html.replace(/src="\/manifest\.js"/g, `src="/${slug}/manifest.js"`);
      // Inject basepath for TanStack Router
      const basepathScript = `<script>window.__BASEPATH__ = '/${slug}';</script>`;
      html = html.replace('<head>', `<head>${basepathScript}`);
      res.setHeader('Content-Type', 'text/html');
      res.send(html);
    } else {
      next();
    }
  });

  app.get('/:slug/*', (req, res, next) => {
    const { slug } = req.params;
    const templateDir = path.join(TEMPLATES_DIR, slug);
    const assetsDir = path.join(templateDir, '.vinxi/build/client');
    
    // Check if this is actually a template directory
    if (!fs.existsSync(templateDir) || !fs.statSync(templateDir).isDirectory()) {
      return next(); // Not a template, continue to showcase app
    }
    
    // For any route under /{slug}, try to serve assets
    const requestPath = (req.params as any)[0] || '';
    
    if (requestPath) {
      // Serve specific asset
      const assetPath = path.join(assetsDir, requestPath);
      if (fs.existsSync(assetPath) && fs.statSync(assetPath).isFile()) {
        return res.sendFile(assetPath);
      }
    }
    
    // Serve index.html for the template with rewritten asset paths
    const indexPath = path.join(assetsDir, 'index.html');
    if (fs.existsSync(indexPath)) {
      let html = fs.readFileSync(indexPath, 'utf-8');
      // Rewrite asset paths to include template slug
      html = html.replace(/src="\/assets\//g, `src="/${slug}/assets/`);
      html = html.replace(/href="\/assets\//g, `href="/${slug}/assets/`);
      html = html.replace(/src="\/manifest\.js"/g, `src="/${slug}/manifest.js"`);
      // Add base tag for client-side routing to work correctly
      html = html.replace('<head>', `<head><base href="/${slug}/">`);
      res.setHeader('Content-Type', 'text/html');
      res.send(html);
    } else {
      next();
    }
  });
  
  // SPA fallback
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
