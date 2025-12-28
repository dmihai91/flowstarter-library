#!/usr/bin/env node
/**
 * Runs MCP server and Showcase dev server concurrently
 * Works on Windows, macOS, and Linux
 */

import { spawn } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const rootDir = join(__dirname, '..');

// Color codes
const colors = {
  reset: '\x1b[0m',
  magenta: '\x1b[35m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
};

function log(prefix, color, message) {
  console.log(`${color}[${prefix}]${colors.reset} ${message}`);
}

console.log(`${colors.cyan}=====================================`);
console.log(`   Flowstarter Dev Environment`);
console.log(`=====================================${colors.reset}\n`);

// Start MCP server in HTTP mode
log('MCP', colors.magenta, 'Starting MCP server on port 3001...');
const mcpServer = spawn('bun', ['run', 'dev:http'], {
  cwd: join(rootDir, 'flowstarter-mcp-server'),
  stdio: ['inherit', 'pipe', 'pipe'],
  shell: true
});

mcpServer.stdout.on('data', (data) => {
  data.toString().split('\n').forEach(line => {
    if (line.trim()) log('MCP', colors.magenta, line);
  });
});

mcpServer.stderr.on('data', (data) => {
  data.toString().split('\n').forEach(line => {
    if (line.trim()) log('MCP', colors.magenta, line);
  });
});

// Start Showcase server
log('Showcase', colors.blue, 'Starting showcase dev server...');
const showcaseServer = spawn('bun', ['run', 'dev'], {
  cwd: join(rootDir, 'templates-showcase'),
  stdio: ['inherit', 'pipe', 'pipe'],
  shell: true
});

showcaseServer.stdout.on('data', (data) => {
  data.toString().split('\n').forEach(line => {
    if (line.trim()) log('Showcase', colors.blue, line);
  });
});

showcaseServer.stderr.on('data', (data) => {
  data.toString().split('\n').forEach(line => {
    if (line.trim()) log('Showcase', colors.blue, line);
  });
});

// Handle process termination
function cleanup() {
  console.log(`\n${colors.yellow}Stopping servers...${colors.reset}`);
  mcpServer.kill();
  showcaseServer.kill();
  process.exit();
}

process.on('SIGINT', cleanup);
process.on('SIGTERM', cleanup);

mcpServer.on('exit', (code) => {
  if (code !== 0 && code !== null) {
    log('MCP', colors.red, `Server exited with code ${code}`);
  }
});

showcaseServer.on('exit', (code) => {
  if (code !== 0 && code !== null) {
    log('Showcase', colors.red, `Server exited with code ${code}`);
  }
});

// Display info after a short delay
setTimeout(() => {
  console.log(`\n${colors.cyan}=====================================`);
  console.log(`${colors.green}Development servers running:`);
  console.log(`${colors.blue}  Showcase: http://localhost:5173`);
  console.log(`${colors.magenta}  MCP Server: http://localhost:3001`);
  console.log(`${colors.cyan}=====================================`);
  console.log(`${colors.yellow}Press Ctrl+C to stop all servers${colors.reset}\n`);
}, 2000);
