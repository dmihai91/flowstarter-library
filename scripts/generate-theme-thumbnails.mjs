#!/usr/bin/env node

import { chromium } from 'playwright';
import { readdirSync, statSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const TEMPLATES_DIR = join(__dirname, '../templates');
const MCP_SERVER_URL = 'http://localhost:3001';

console.log('📸 Generating theme-specific thumbnails...\n');

// Get templates with built output
const templates = readdirSync(TEMPLATES_DIR)
  .filter(name => {
    const fullPath = join(TEMPLATES_DIR, name);
    const buildPath = join(fullPath, '.vinxi/build/client');
    return statSync(fullPath).isDirectory() && existsSync(buildPath);
  });

console.log(`Found ${templates.length} built templates: ${templates.join(', ')}\n`);

async function captureScreenshot(page, theme, outputPath) {
  // Toggle dark mode class and force style recalculation
  const debugInfo = await page.evaluate((isDark) => {
    const html = document.documentElement;
    if (isDark) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
    
    // Force style recalculation by accessing computed styles
    const body = document.body;
    const computedStyle = window.getComputedStyle(body);
    const bgColor = computedStyle.backgroundColor;
    
    // Force reflow and repaint
    void html.offsetHeight;
    void body.offsetHeight;
    
    // Check if any dark: classes are actually applied
    const heroSection = document.querySelector('[class*="from-"]');
    const heroClasses = heroSection ? heroSection.className : 'no hero found';
    const heroStyle = heroSection ? window.getComputedStyle(heroSection).backgroundImage : 'no style';
    
    // Test if dark mode CSS is working at all by checking body background
    const testDiv = document.createElement('div');
    testDiv.className = 'bg-white dark:bg-gray-900';
    body.appendChild(testDiv);
    const testBg = window.getComputedStyle(testDiv).backgroundColor;
    body.removeChild(testDiv);
    
    return {
      hasClass: html.classList.contains('dark'),
      bgColor,
      heroClasses,
      heroStyle,
      testBg
    };
  }, theme === 'dark');
  
  if (theme === 'dark') {
    console.log(`   Dark class applied: ${debugInfo.hasClass}`);
    console.log(`   Body bg: ${debugInfo.bgColor}`);
    console.log(`   Test div bg (should be gray-900 if dark mode works): ${debugInfo.testBg}`);
    console.log(`   Hero gradient: ${debugInfo.heroStyle.substring(0, 100)}...`);
  }
  
  // Wait for styles to apply
  await page.waitForTimeout(1000);
  
  // Capture screenshot
  await page.screenshot({ 
    path: outputPath, 
    type: 'png',
    clip: { x: 0, y: 0, width: 1200, height: 800 }
  });
}

async function generateThumbnails(templateName) {
  const templatePath = join(TEMPLATES_DIR, templateName);
  
  console.log(`📦 ${templateName}`);
  
  const browser = await chromium.launch({ 
    headless: true,
    args: ['--disable-gpu', '--no-sandbox']
  });
  
  try {
    const page = await browser.newPage({
      viewport: { width: 1200, height: 800 },
    });
    
    // Navigate to template via live preview endpoint which handles routing correctly
    const url = `${MCP_SERVER_URL}/${templateName}/`;
    
    try {
      await page.goto(url, { 
        waitUntil: 'networkidle',
        timeout: 30000 
      });
    } catch (error) {
      console.log(`   ⚠️  Warning: ${error.message}`);
    }
    
    // Wait for CSS to be fully loaded
    await page.waitForLoadState('load');
    await page.waitForTimeout(2000);
    
    // Check page content
    const pageInfo = await page.evaluate(() => {
      const bodyText = document.body.textContent || '';
      const hasNotFound = bodyText.includes('Not Found') || bodyText.includes('not found');
      const rootEl = document.getElementById('root');
      const rootContent = rootEl ? rootEl.innerHTML.substring(0, 200) : 'no root element';
      return { bodyText: bodyText.substring(0, 300), hasNotFound, rootContent };
    });
    
    if (pageInfo.hasNotFound) {
      console.log(`   ⚠️  Warning: Page shows "Not Found"`);
      console.log(`   Body text: ${pageInfo.bodyText}`);
      console.log(`   Root HTML: ${pageInfo.rootContent}`);
    }
    
    // Capture light theme
    const lightPath = join(templatePath, 'thumbnail-light.png');
    await captureScreenshot(page, 'light', lightPath);
    console.log(`   ✅ thumbnail-light.png`);
    
    // Capture dark theme
    const darkPath = join(templatePath, 'thumbnail-dark.png');
    await captureScreenshot(page, 'dark', darkPath);
    console.log(`   ✅ thumbnail-dark.png`);
    
    await page.close();
    return true;
  } catch (error) {
    console.error(`   ❌ Failed: ${error.message}`);
    return false;
  } finally {
    await browser.close();
  }
}

async function main() {
  console.log(`⚠️  Make sure the MCP server is running on ${MCP_SERVER_URL}`);
  console.log(`   Run: cd flowstarter-mcp-server && bun run dev:http\n`);
  
  // Quick check if server is running
  try {
    const response = await fetch(`${MCP_SERVER_URL}/health`);
    if (!response.ok) {
      throw new Error('Server not healthy');
    }
    console.log('✓ MCP server is running\n');
  } catch (error) {
    console.error('❌ MCP server is not running or not reachable');
    console.error(`   Please start it with: cd flowstarter-mcp-server && bun run dev:http\n`);
    process.exit(1);
  }
  
  let successCount = 0;
  
  for (const template of templates) {
    if (await generateThumbnails(template)) {
      successCount++;
    }
    console.log('');
  }
  
  console.log('='.repeat(60));
  console.log(`\n✨ Generated thumbnails for ${successCount}/${templates.length} templates`);
  console.log('\n' + '='.repeat(60));
}

main().catch(console.error);
