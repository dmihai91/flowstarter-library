#!/usr/bin/env node

/**
 * Build all templates for preview in the showcase
 */

import { execSync } from 'child_process';
import { readdirSync, statSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const TEMPLATES_DIR = join(__dirname, '../templates');

console.log('🏗️  Building all templates...\n');

// Get all template directories
const templates = readdirSync(TEMPLATES_DIR)
  .filter(name => {
    const fullPath = join(TEMPLATES_DIR, name);
    return statSync(fullPath).isDirectory() && existsSync(join(fullPath, 'package.json'));
  });

console.log(`Found ${templates.length} templates: ${templates.join(', ')}\n`);

let successCount = 0;
let failCount = 0;

for (const template of templates) {
  const templatePath = join(TEMPLATES_DIR, template);
  
  console.log(`\n📦 Building ${template}...`);
  console.log(`   Path: ${templatePath}`);
  
  try {
    // Install dependencies if node_modules doesn't exist
    if (!existsSync(join(templatePath, 'node_modules'))) {
      console.log(`   Installing dependencies...`);
      execSync('bun install', { 
        cwd: templatePath, 
        stdio: ['ignore', 'pipe', 'pipe']
      });
    }
    
    // Build the template
    console.log(`   Building...`);
    execSync('bun run build', { 
      cwd: templatePath, 
      stdio: ['ignore', 'pipe', 'pipe']
    });
    
    console.log(`   ✅ ${template} built successfully`);
    successCount++;
  } catch (error) {
    console.error(`   ❌ Failed to build ${template}`);
    console.error(`   Error: ${error.message}`);
    failCount++;
  }
}

console.log('\n' + '='.repeat(60));
console.log(`\n✨ Build complete!`);
console.log(`   ✅ Successful: ${successCount}`);
if (failCount > 0) {
  console.log(`   ❌ Failed: ${failCount}`);
}
console.log('\n' + '='.repeat(60));
console.log('\n💡 Run the showcase with: cd flowstarter-mcp-server && bun start');
console.log('   Then visit: http://localhost:3001\n');
