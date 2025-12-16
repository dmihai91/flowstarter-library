#!/usr/bin/env node

const { chromium } = require('playwright');
const fs = require('fs').promises;
const path = require('path');

const OUTPUT_DIR = path.join(process.cwd(), 'public', 'assets', 'template-thumbnails');
const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

// Templates to capture
const TEMPLATES = [
  'personal-brand-pro',
  'local-business-pro',
  'saas-product-pro',
];

async function captureTemplate(browser, templateId, theme = 'light') {
  const themeParam = theme === 'dark' ? '&theme=dark' : '';
  const url = `${BASE_URL}/template-preview/${templateId}?projectName=Sample${themeParam}`;
  
  console.log(`📸 ${templateId} (${theme})`);
  
  const page = await browser.newPage({
    viewport: { width: 1400, height: 900 },
  });
  
  // Add system token header if available
  const systemToken = process.env.SYSTEM_TOKEN;
  if (systemToken) {
    await page.setExtraHTTPHeaders({
      'x-system-token': systemToken,
    });
  }
  
  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(3000); // Wait for images
    
    const suffix = theme === 'dark' ? '-dark' : '';
    const filename = `${templateId}${suffix}.png`;
    const outPath = path.join(OUTPUT_DIR, filename);
    
    await page.screenshot({ 
      path: outPath, 
      type: 'png',
      clip: { x: 0, y: 0, width: 1400, height: 900 }
    });
    
    console.log(`   ✅ ${filename}`);
    return true;
  } catch (error) {
    console.error(`   ❌ Failed: ${error.message}`);
    return false;
  } finally {
    await page.close();
  }
}

async function main() {
  // Ensure output directory exists
  await fs.mkdir(OUTPUT_DIR, { recursive: true });
  
  console.log('🚀 Generating thumbnails from preview server');
  console.log(`   Server: ${BASE_URL}`);
  console.log(`   Output: ${OUTPUT_DIR}\n`);
  
  const browser = await chromium.launch({ 
    headless: true,
    args: ['--disable-gpu', '--no-sandbox'] 
  });
  
  try {
    let success = 0;
    const total = TEMPLATES.length * 2; // light + dark
    
    for (const templateId of TEMPLATES) {
      // Light theme
      if (await captureTemplate(browser, templateId, 'light')) success++;
      
      // Dark theme
      if (await captureTemplate(browser, templateId, 'dark')) success++;
    }
    
    console.log(`\n✨ Done! ${success}/${total} thumbnails generated`);
  } finally {
    await browser.close();
  }
}

main().catch(console.error);
