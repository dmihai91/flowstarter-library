#!/usr/bin/env node

/**
 * Update Thumbnails Script
 * 
 * This script automates the entire process of:
 * 1. Generating template thumbnails from the preview server
 * 2. Copying them to template directories
 * 3. Rebuilding and restarting the Docker container
 */

const { chromium } = require('playwright');
const fs = require('fs');
const fsp = require('fs').promises;
const path = require('path');
const { execSync, spawn } = require('child_process');

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';
const OUTPUT_DIR = path.join(process.cwd(), 'public', 'assets', 'template-thumbnails');

const TEMPLATES = [
  'personal-brand-pro',
  'local-business-pro',
  'saas-product-pro',
];

async function waitForServer(url, timeout = 60000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    try {
      const response = await fetch(url, { method: 'HEAD' });
      if (response.ok) return true;
    } catch (e) {
      // Ignore
    }
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
  return false;
}

async function startTemplateServer(templateId) {
  const templateDir = path.join(process.cwd(), 'templates', templateId, 'start');
  console.log(`\n🚀 Starting server for ${templateId}...`);
  
  // Install dependencies if needed
  const nodeModulesPath = path.join(templateDir, 'node_modules');
  if (!fs.existsSync(nodeModulesPath)) {
    console.log('📦 Installing dependencies (this may take a minute)...');
    try {
      execSync('npm install', { 
        cwd: templateDir, 
        stdio: 'inherit',
        shell: true 
      });
    } catch (error) {
      console.error(`❌ Failed to install dependencies for ${templateId}: ${error.message}`);
      throw error;
    }
  }

  // Start server
  console.log('   Starting dev server...');
  const server = spawn('npm', ['run', 'dev', '--', '--port', '3000'], {
    cwd: templateDir,
    stdio: 'ignore', // 'inherit' might be too noisy
    shell: true,
    detached: true // Allow killing process group
  });

  const ready = await waitForServer(BASE_URL);
  if (!ready) {
    stopServer(server);
    throw new Error(`Server for ${templateId} failed to start or is not reachable at ${BASE_URL}`);
  }
  
  console.log('✅ Server ready');
  return server;
}

function stopServer(child) {
  if (!child) return;
  try {
    if (process.platform === 'win32') {
      execSync(`taskkill /pid ${child.pid} /T /F`, { stdio: 'ignore' });
    } else {
      process.kill(-child.pid, 'SIGTERM');
    }
  } catch (e) {
    // Ignore if already stopped
  }
}

async function captureTemplate(browser, templateId, theme = 'light') {
  const themeParam = theme === 'dark' ? '&theme=dark' : '';
  const url = `${BASE_URL}/?theme=${theme === 'dark' ? 'midnight' : 'modern'}`; // Use theme param logic
  
  console.log(`📸 Capturing ${templateId} (${theme})...`);
  
  const page = await browser.newPage({
    viewport: { width: 1400, height: 900 },
  });
  
  try {
    // Ensure media features match theme
    await page.emulateMedia({ colorScheme: theme });

    await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(3000); // Wait for animations
  
    const suffix = theme === 'dark' ? '-dark' : '-light';
    
    // Capture thumbnail (viewport-clipped for cards)
    const thumbnailFilename = `${templateId}${suffix}.png`;
    const thumbnailPath = path.join(OUTPUT_DIR, thumbnailFilename);
    await page.screenshot({ 
      path: thumbnailPath, 
      type: 'png',
      clip: { x: 0, y: 0, width: 1400, height: 900 }
    });
    console.log(`   ✅ ${thumbnailFilename} (thumbnail)`);
    
    // Capture full-page preview (for modal)
    const previewFilename = `${templateId}${suffix}-full.png`;
    const previewPath = path.join(OUTPUT_DIR, previewFilename);
    await page.screenshot({ 
      path: previewPath, 
      type: 'png',
      fullPage: true
    });
    console.log(`✅ ${previewFilename} (full-page preview)`);
    
    return { success: true, thumbnailFilename, previewFilename, templateId, theme };
  } catch (error) {
    console.error(`   ❌ Failed: ${error.message}`);
    return { success: false, templateId, theme };
  } finally {
    await page.close();
  }
}

async function copyThumbnailsToTemplates() {
  console.log('\n📋 Copying thumbnails to template directories...');
  
  for (const templateId of TEMPLATES) {
    const templateDir = path.join(process.cwd(), 'templates', templateId);
    
    // Copy Light variants
    try {
      await fsp.copyFile(
        path.join(OUTPUT_DIR, `${templateId}-light.png`),
        path.join(templateDir, 'thumbnail-light.png')
      );
      // Also set as default
      await fsp.copyFile(
        path.join(OUTPUT_DIR, `${templateId}-light.png`),
        path.join(templateDir, 'thumbnail.png')
      );
    } catch (e) { /* ignore */ }

    try {
      await fsp.copyFile(
        path.join(OUTPUT_DIR, `${templateId}-light-full.png`),
        path.join(templateDir, 'preview-light.png')
      );
       // Also set as default
      await fsp.copyFile(
        path.join(OUTPUT_DIR, `${templateId}-light-full.png`),
        path.join(templateDir, 'preview.png')
      );
    } catch (e) { /* ignore */ }

    // Copy Dark variants
    try {
      await fsp.copyFile(
        path.join(OUTPUT_DIR, `${templateId}-dark.png`),
        path.join(templateDir, 'thumbnail-dark.png')
      );
    } catch (e) { /* ignore */ }

    try {
      await fsp.copyFile(
        path.join(OUTPUT_DIR, `${templateId}-dark-full.png`),
        path.join(templateDir, 'preview-dark.png')
      );
    } catch (e) { /* ignore */ }
    
    console.log(`✅ ${templateId}`);
  }
}

async function rebuildDocker() {
  console.log('\n🐳 Rebuilding Docker container...');
  
  try {
    console.log('   Building image...');
    execSync('docker-compose build', { 
      cwd: process.cwd(),
      stdio: 'inherit'
    });
    
    console.log('   Restarting container...');
    execSync('docker-compose up -d', { 
      cwd: process.cwd(),
      stdio: 'inherit'
    });
    
    console.log('✅ Docker container updated');
  } catch (error) {
    console.error('❌ Docker rebuild failed:', error.message);
    throw error;
  }
}

async function main() {
  console.log('🚀 Automated Thumbnail Update Process\n');
  console.log(`Output Directory: ${OUTPUT_DIR}\n`);
  
  // Step 1: Ensure output directory exists
  await fsp.mkdir(OUTPUT_DIR, { recursive: true });
  
  // Step 2: Generate thumbnails
  console.log('Step 1/3: Generating thumbnails\n');
  const browser = await chromium.launch({ 
    headless: true,
    args: ['--disable-gpu', '--no-sandbox'] 
  });
  
  let successful = 0;
  let totalAttempts = 0;
  
  try {
    for (const templateId of TEMPLATES) {
      console.log(`\nProcessing ${templateId}...`);
      let server = null;
      try {
        server = await startTemplateServer(templateId);
        
        // Capture light theme
        const resLight = await captureTemplate(browser, templateId, 'light');
        if (resLight.success) successful++;
        totalAttempts++;
        
        // Capture dark theme
        const resDark = await captureTemplate(browser, templateId, 'dark');
        if (resDark.success) successful++;
        totalAttempts++;
        
      } catch (error) {
        console.error(`❌ Failed to process ${templateId}: ${error.message}`);
      } finally {
        if (server) {
          console.log(`Stopping server for ${templateId}...`);
          stopServer(server);
          // Wait a bit for port to free up
          await new Promise(resolve => setTimeout(resolve, 2000));
        }
      }
    }
    
    console.log(`\nGenerated ${successful}/${totalAttempts} thumbnails`);
    
  } finally {
    await browser.close();
  }
  
  // Step 3: Copy thumbnails to template directories
  console.log('\nStep 2/3: Copying thumbnails to templates\n');
  if (successful > 0) {
      await copyThumbnailsToTemplates();
  } else {
      console.log('⚠️ Skipping thumbnail copy (no successful captures)');
  }
  
  // Step 4: Rebuild Docker
  console.log('\nStep 3/3: Updating Docker container\n');
  await rebuildDocker();
  
  console.log('\n✨ Update process finished');
  
  console.log('\n📍 Test URLs:');
  TEMPLATES.forEach(template => {
    console.log(`http://localhost:3001/api/templates/${template}/thumbnail?theme=light`);
    console.log(`http://localhost:3001/api/templates/${template}/thumbnail?theme=dark`);
  });
}

main().catch((error) => {
  console.error('\n❌ Process failed:', error.message);
  process.exit(1);
});
