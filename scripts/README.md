# Automation Scripts

Build automation, thumbnail generation, and deployment scripts for the Flowstarter Library.

## Quick Start

### One-Command Update (Recommended)

```bash
npm run thumbnails:update
```

This single command will:
1. ✅ Generate thumbnails from preview server
2. ✅ Copy them to template directories
3. ✅ Rebuild Docker image
4. ✅ Restart Docker container

**Prerequisites:**
- Flowstarter app running on `http://localhost:3000`
- Playwright installed (`npm install`)

**Note:** These scripts use Node.js (not Bun) for Playwright compatibility.

## Available Scripts

### Build & Development

#### `build-all-templates.js`
Builds all templates in the repository sequentially.

```bash
node scripts/build-all-templates.js
```

**What it does:**
- Iterates through all template directories
- Runs `bun install` and `bun build` for each
- Logs build status and errors
- Useful for CI/CD pipelines

#### `dev.sh` / `dev.ps1`
Starts development environment with all services.

```bash
# Linux/Mac
./scripts/dev.sh

# Windows
.\scripts\dev.ps1
```

**What it does:**
- Starts MCP server (port 3100)
- Starts template showcase (port 5173)
- Runs all services in parallel

### Thumbnail Generation

#### `update-thumbnails.js` (Recommended)

**Automated end-to-end thumbnail update**

```bash
# Run via npm (uses Node.js)
npm run thumbnails:update

# Or directly with Node
node scripts/update-thumbnails.js
```

**What it does:**
- Launches headless Chromium
- Captures screenshots of all templates (light + dark themes)
- Copies thumbnails to each template directory
- Rebuilds and restarts Docker container

**Environment Variables:**
- `BASE_URL` - Preview server URL (default: `http://localhost:3000`)

### `generate-template-thumbnails.js`

**Generate thumbnails only** (without Docker rebuild)

```bash
npm run thumbnails:generate
```

Outputs to: `public/assets/template-thumbnails/`

## Manual Workflow

If you prefer manual control:

```bash
# 1. Generate thumbnails
npm run thumbnails:generate

# 2. Copy to template directories (manual)
cp public/assets/template-thumbnails/local-business-pro.png local-business-pro/thumbnail.png
cp public/assets/template-thumbnails/local-business-pro.png local-business-pro/preview.png
# ... repeat for other templates

# 3. Rebuild Docker
npm run docker:build

# 4. Restart container
npm run docker:up
```

## Output

### Generated Files

After running, you'll have:

```
local-business-pro/
  ├── thumbnail.png     (1400x900px)
  └── preview.png       (1400x900px)

personal-brand-pro/
  ├── thumbnail.png     (1400x900px)
  └── preview.png       (1400x900px)

saas-product-pro/
  ├── thumbnail.png     (1400x900px)
  └── preview.png       (1400x900px)
```

### Served URLs

Thumbnails are served by MCP server:
- `http://localhost:3001/api/templates/{slug}/thumbnail`
- `http://localhost:3001/api/templates/{slug}/preview`

## Troubleshooting

### "Preview server not responding"

Make sure Flowstarter is running:
```bash
cd path/to/flowstarter
npm run dev
```

### "Playwright not found"

Install dependencies:
```bash
npm install
npx playwright install chromium
```

### "Docker command failed"

Ensure Docker Desktop is running and `docker-compose` is available.

### Timeouts

Some templates might timeout on first load. The script will continue with others. You can:
- Increase timeout in the script (currently 30s)
- Run the script again for failed templates
- Pre-warm the templates by visiting them in browser first

## Best Practices

1. **Update after template changes**: Run `npm run thumbnails:update` whenever you modify template designs

2. **Commit generated images**: Add the generated thumbnails to git so they're available in production

3. **Use light themes for consistency**: The script prefers light theme screenshots, falling back to dark if light fails

4. **Test locally first**: Visit preview URLs manually before running script to ensure they load correctly

## Production

For production deployments:

1. Generate thumbnails in CI/CD:
   ```yaml
   - run: npm install
   - run: npm run thumbnails:generate
   ```

2. Include in Docker build:
   ```dockerfile
   COPY local-business-pro/thumbnail.png ../local-business-pro/
   COPY local-business-pro/preview.png ../local-business-pro/
   ```

3. Or serve from CDN:
   - Upload to S3/Cloudflare
   - Update `BASE_URL` in `list.ts` to point to CDN

## See Also

- `TEMPLATE-IMAGES.md` - Guidelines for template images
- `MCP-INTEGRATION.md` - How images are served by MCP server
- `DOCKER.md` - Docker deployment guide
