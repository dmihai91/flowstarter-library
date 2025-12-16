#!/usr/bin/env node
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Template variable replacements
const DEFAULT_REPLACEMENTS = {
  PROJECT_NAME: 'my-test-project',
  PROJECT_DESCRIPTION: 'A test project generated from template',
  AUTHOR_NAME: 'Test Author',
  AUTHOR_EMAIL: 'test@example.com',
  SITE_URL: 'https://example.com',
  SITE_NAME: 'Test Site',
  BUSINESS_NAME: 'Test Business',
  BUSINESS_DESCRIPTION: 'A test business description',
};

async function copyDirectory(src, dest, replacements) {
  await fs.mkdir(dest, { recursive: true });
  const entries = await fs.readdir(src, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    // Skip certain directories
    if (entry.isDirectory()) {
      if (['node_modules', '.git', 'build', 'dist', '.next', '.vinxi'].includes(entry.name)) {
        continue;
      }
      await copyDirectory(srcPath, destPath, replacements);
    } else {
      // Skip certain files
      if (['.DS_Store', 'Thumbs.db', 'bun.lockb', 'package-lock.json', 'yarn.lock'].includes(entry.name)) {
        continue;
      }

      // Read file content
      let content = await fs.readFile(srcPath, 'utf-8');

      // Replace variables in content
      for (const [key, value] of Object.entries(replacements)) {
        const placeholder = `{{${key}}}`;
        content = content.replaceAll(placeholder, value);
      }

      // Write to destination
      await fs.writeFile(destPath, content, 'utf-8');
    }
  }
}

async function generateTemplate(templateName, outputDir, customReplacements = {}) {
  const templatePath = path.join(__dirname, templateName);
  const replacements = { ...DEFAULT_REPLACEMENTS, ...customReplacements };

  console.log(`📦 Generating template: ${templateName}`);
  console.log(`📁 Output directory: ${outputDir}`);
  console.log(`🔄 Replacements:`);
  for (const [key, value] of Object.entries(replacements)) {
    console.log(`   ${key} = ${value}`);
  }
  console.log('');

  // Check if template exists
  try {
    await fs.access(templatePath);
  } catch (error) {
    console.error(`❌ Template not found: ${templateName}`);
    console.error(`   Available templates: local-business-pro, personal-brand-pro, saas-product-pro`);
    process.exit(1);
  }

  // Check if output directory exists
  try {
    await fs.access(outputDir);
    console.error(`❌ Output directory already exists: ${outputDir}`);
    console.error(`   Please remove it first or choose a different name.`);
    process.exit(1);
  } catch (error) {
    // Directory doesn't exist, which is what we want
  }

  console.log('⏳ Copying files and replacing variables...');
  await copyDirectory(templatePath, outputDir, replacements);

  console.log('✅ Template generated successfully!');
  console.log('');
  console.log('Next steps:');
  console.log(`   cd ${path.basename(outputDir)}`);
  console.log(`   bun install  # or npm install`);
  console.log(`   bun dev      # or npm run dev`);
}

// CLI
const args = process.argv.slice(2);

if (args.length === 0) {
  console.log('Usage: node generate-template.js <template-name> [output-dir] [options]');
  console.log('');
  console.log('Available templates:');
  console.log('  - local-business-pro');
  console.log('  - personal-brand-pro');
  console.log('  - saas-product-pro');
  console.log('');
  console.log('Options (format: KEY=VALUE):');
  console.log('  PROJECT_NAME="my-project"');
  console.log('  PROJECT_DESCRIPTION="My awesome project"');
  console.log('  AUTHOR_NAME="John Doe"');
  console.log('  SITE_URL="https://example.com"');
  console.log('');
  console.log('Examples:');
  console.log('  node generate-template.js local-business-pro my-restaurant');
  console.log('  node generate-template.js saas-product-pro my-saas PROJECT_NAME="My SaaS" SITE_URL="https://mysaas.com"');
  process.exit(0);
}

const templateName = args[0];
const outputDir = args[1] || `test-${templateName}`;

// Parse custom replacements
const customReplacements = {};
for (let i = 2; i < args.length; i++) {
  const arg = args[i];
  const match = arg.match(/^([A-Z_]+)=(.+)$/);
  if (match) {
    const [, key, value] = match;
    customReplacements[key] = value.replace(/^["']|["']$/g, ''); // Remove quotes
  }
}

generateTemplate(templateName, outputDir, customReplacements).catch(console.error);
