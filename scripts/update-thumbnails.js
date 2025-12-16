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
const fs = require('fs').promises;
const path = require('path');
const { execSync } = require('child_process');

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';
const OUTPUT_DIR = path.join(process.cwd(), 'public', 'assets', 'template-thumbnails');

const TEMPLATES = [
  'personal-brand-pro',
  'local-business-pro',
  'saas-product-pro',
];

async function captureTemplate(browser, templateId, theme = 'light') {
  const themeParam = theme === 'dark' ? '&theme=dark' : '';
  const url = `${BASE_URL}/template-preview/${templateId}?projectName=Sample${themeParam}`;
  
  console.log(`📸 Capturing ${templateId} (${theme})...`);
  
  const page = await browser.newPage({
    viewport: { width: 1400, height: 900 },
  });
  
  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(3000);
    
    const suffix = theme === 'dark' ? '-dark' : '';
    const filename = `${templateId}${suffix}.png`;
    const outPath = path.join(OUTPUT_DIR, filename);
    
    await page.screenshot({ 
      path: outPath, 
      type: 'png',
      clip: { x: 0, y: 0, width: 1400, height: 900 }
    });
    
    console.log(`   ✅ ${filename}`);
    return { success: true, filename, templateId, theme };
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
    const templateDir = path.join(process.cwd(), templateId);
    
    // Try light version first, fall back to dark if it doesn't exist
    let sourceFile = path.join(OUTPUT_DIR, `${templateId}.png`);
    
    try {
      await fs.access(sourceFile);
    } catch {
      // Light version doesn't exist, try dark
      sourceFile = path.join(OUTPUT_DIR, `${templateId}-dark.png`);
      try {
        await fs.access(sourceFile);
      } catch {
        console.error(`   ❌ No thumbnail found for ${templateId}`);
        continue;
      }
    }
    
    const thumbnailPath = path.join(templateDir, 'thumbnail.png');
    const previewPath = path.join(templateDir, 'preview.png');
    
    await fs.copyFile(sourceFile, thumbnailPath);
    await fs.copyFile(sourceFile, previewPath);
    
    console.log(`   ✅ ${templateId}`);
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
    
    console.log('   ✅ Docker container updated');
  } catch (error) {
    console.error('   ❌ Docker rebuild failed:', error.message);
    throw error;
  }
}

async function main() {
  console.log('🚀 Automated Thumbnail Update Process\n');
  console.log(`   Preview Server: ${BASE_URL}`);
  console.log(`   Output Directory: ${OUTPUT_DIR}\n`);
  
  // Step 1: Ensure output directory exists
  await fs.mkdir(OUTPUT_DIR, { recursive: true });
  
  // Step 2: Generate thumbnails
  console.log('Step 1/3: Generating thumbnails\n');
  const browser = await chromium.launch({ 
    headless: true,
    args: ['--disable-gpu', '--no-sandbox'] 
  });
  
  try {
    const results = [];
    
    for (const templateId of TEMPLATES) {
      // Capture light theme
      results.push(await captureTemplate(browser, templateId, 'light'));
      
      // Capture dark theme
      results.push(await captureTemplate(browser, templateId, 'dark'));
    }
    
    const successful = results.filter(r => r.success).length;
    const total = results.length;
    
    console.log(`\n   Generated ${successful}/${total} thumbnails`);
    
    if (successful === 0) {
      throw new Error('No thumbnails were generated successfully');
    }
  } finally {
    await browser.close();
  }
  
  // Step 3: Copy thumbnails to template directories
  console.log('\nStep 2/3: Copying thumbnails to templates\n');
  await copyThumbnailsToTemplates();
  
  // Step 4: Rebuild Docker
  console.log('\nStep 3/3: Updating Docker container\n');
  await rebuildDocker();
  
  console.log('\n✨ Complete! Thumbnails updated and Docker restarted');
  console.log('\n📍 Test URLs:');
  TEMPLATES.forEach(template => {
    console.log(`   http://localhost:3001/api/templates/${template}/thumbnail`);
  });
}

main().catch((error) => {
  console.error('\n❌ Process failed:', error.message);
  process.exit(1);
});
