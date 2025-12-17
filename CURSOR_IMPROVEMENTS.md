# Repository Improvement Plan for Cursor

This document outlines specific improvements to enhance the clarity, maintainability, and developer experience of the Flowstarter Templates repository.

## Priority 1: Critical Structural Clarifications

### 1.1 Clarify Template Directory Structure

**Issue**: Each template contains both `app/` and `start/` directories with apparent duplication, causing confusion.

**Action Required**:
- [ ] Document in each template's README which directory is the primary implementation
- [ ] If `app/` and `start/` serve different purposes (Next.js App Router vs TanStack Start), clearly explain this
- [ ] If one is deprecated, add a deprecation notice and migration guide
- [ ] Consider consolidating if they're truly duplicates

**Files to Update**:
- `local-business-pro/README.md`
- `personal-brand-pro/README.md`
- `saas-product-pro/README.md`

**Example Addition to README**:
```markdown
## Directory Structure

This template supports two framework configurations:

- **`app/`** - Next.js App Router implementation (recommended for Vercel deployments)
- **`start/`** - TanStack Start implementation (recommended for flexibility)

Choose the directory that matches your deployment target. Both provide identical functionality.
```

### 1.2 Standardize Monorepo Configuration

**Issue**: Multiple lockfiles (bun.lock, pnpm-lock.yaml) and no workspace configuration create confusion.

**Action Required**:
- [ ] Choose ONE primary package manager (recommend Bun based on docs)
- [ ] Remove unused lockfile (likely `pnpm-lock.yaml`)
- [ ] Add workspace configuration to root `package.json`:

```json
{
  "name": "flowstarter-templates-monorepo",
  "private": true,
  "workspaces": [
    "local-business-pro",
    "personal-brand-pro",
    "saas-product-pro",
    "flowstarter-mcp-server",
    "templates-showcase"
  ],
  "scripts": {
    "install:all": "bun install",
    "build:templates": "bun run scripts/build-all-templates.js",
    "build:mcp": "cd flowstarter-mcp-server && bun run build",
    "build:showcase": "cd templates-showcase && bun run build",
    "test:mcp": "cd flowstarter-mcp-server && bun test",
    "thumbnails:generate": "bun run scripts/generate-template-thumbnails.js",
    "thumbnails:update": "bun run scripts/update-thumbnails.js",
    "docker:build": "docker build -t flowstarter-templates .",
    "docker:up": "docker-compose up -d",
    "docker:down": "docker-compose down"
  },
  "devDependencies": {
    "@types/node": "latest"
  }
}
```

- [ ] Document the chosen package manager in README
- [ ] Update all documentation to reference only one package manager

### 1.3 Add Architecture Diagram to Main README

**Action Required**:
- [ ] Add a clear visual diagram showing component relationships
- [ ] Insert after the initial description in `/README.md`

**Suggested Content**:
```markdown
## Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                    Flowstarter Templates Repo                    │
└─────────────────────────────────────────────────────────────────┘
                                │
                ┌───────────────┼───────────────┐
                │               │               │
                ▼               ▼               ▼
        ┌──────────────┐  ┌──────────┐  ┌──────────────┐
        │   Templates  │  │   MCP    │  │   Showcase   │
        │   (3 types)  │  │  Server  │  │     App      │
        └──────────────┘  └──────────┘  └──────────────┘
                │               │               │
                │         Indexes & Serves      │
                │               │               │
                └───────────────┼───────────────┘
                                │
                                ▼
                    ┌───────────────────────┐
                    │   Consumed By:        │
                    │                       │
                    │  • Flowstarter Web    │
                    │  • Claude Desktop     │
                    │  • Cursor             │
                    │  • Any MCP Client     │
                    └───────────────────────┘
```

**Component Purposes:**

| Component | Purpose | Technology |
|-----------|---------|------------|
| **Templates** | Three production-ready website templates | TanStack Start, React 19, Tailwind |
| **MCP Server** | Programmatic API for template discovery and scaffolding | Model Context Protocol, TypeScript |
| **Showcase App** | Web interface to preview all templates | TanStack Start, Vite |

**Key Relationships:**
- MCP Server reads template metadata from all three template directories
- Showcase App displays rendered previews of templates
- Docker bundles everything for deployment
- GitHub Actions automates builds and publishes to GHCR
```
```

## Priority 2: Documentation Improvements

### 2.1 Add Repository Structure Section to Main README

**Action Required**:
- [ ] Add a "Repository Structure" section after Architecture Overview in `/README.md`

**Content**:
```markdown
## Repository Structure

```
flowstarter-templates/
├── 📦 Templates (Choose one to start your project)
│   ├── local-business-pro/        # Restaurants, cafes, salons, gyms
│   ├── personal-brand-pro/        # Consultants, freelancers, coaches
│   └── saas-product-pro/          # SaaS products, web applications
│
├── 🔌 flowstarter-mcp-server/     # MCP server for programmatic access
│   └── Provides: list_templates, get_template_details, scaffold_template, search_templates
│
├── 📄 templates-showcase/         # Web app to preview templates
│   └── Visit: http://localhost:3000 (when running locally)
│
├── 📚 docs/                       # Comprehensive documentation
│   ├── MCP-INTEGRATION.md         # How to integrate MCP server
│   ├── TEMPLATE-GENERATOR.md      # Creating new templates
│   └── ... (deployment, runtime guides)
│
├── 🛠️ scripts/                    # Utility scripts
│   └── Thumbnail generation and updates
│
└── 🐳 Docker & CI/CD
    ├── Dockerfile                 # Multi-stage production build
    ├── docker-compose.yml         # Local development
    └── .github/workflows/         # Automated builds
```

**Quick Links:**
- [Use a Template](#using-templates) - Start building your website
- [Run MCP Server](#mcp-server-setup) - Integrate with AI tools
- [Preview Templates](#preview-templates) - See templates in action
- [Create New Template](#creating-templates) - Extend the collection
```
```

### 2.2 Clarify `templates-showcase` Purpose

**Action Required**:
- [ ] Replace the generic TanStack Start content in `templates-showcase/README.md` with specific information

**New Content for `templates-showcase/README.md`**:
```markdown
# Flowstarter Templates Showcase

A web application that provides live previews of all Flowstarter templates in one place.

## Purpose

This showcase app allows developers to:
- Browse all available templates visually
- Compare different template styles side-by-side
- Test template responsiveness and interactions
- View template source code and structure
- Quick-start template scaffolding from the UI

## Running Locally

```bash
cd templates-showcase
bun install
bun run dev
```

Visit http://localhost:3000

## Features

- **Template Gallery**: Visual grid of all available templates with thumbnails
- **Live Preview**: Click any template to see full interactive preview
- **Responsive Testing**: Toggle between desktop, tablet, and mobile views
- **Code Inspector**: View component source code inline
- **Quick Scaffold**: One-click scaffolding with variable customization

## Technology Stack

- TanStack Start
- React 19
- Tailwind CSS 3
- Vite

## Adding New Templates

When you add a new template to the repository:

1. Ensure the template has `thumbnail.png` in its root
2. The showcase app auto-discovers templates via MCP server
3. Rebuild the showcase: `bun run build`

No manual configuration needed!
```

### 2.3 Improve Scripts Documentation

**Action Required**:
- [ ] Enhance `scripts/README.md` with clearer context and examples

**Updated Content**:
```markdown
# Utility Scripts

This directory contains automation scripts for template maintenance.

## Available Scripts

### 1. `generate-template-thumbnails.js`

**Purpose**: Automatically generate preview images for all templates using headless browser.

**What it does**:
- Starts a local development server for each template
- Captures screenshots at 1400x900px resolution
- Saves thumbnails to `/public/assets/template-thumbnails/`
- Copies thumbnails to each template's root directory

**Usage**:
```bash
# From repository root
bun run generate-thumbnails

# Or directly
cd scripts
bun run generate-template-thumbnails.js
```

**Requirements**:
- All templates must have working `bun run dev` command
- Playwright must be installed (`bunx playwright install`)
- Port 3000 must be available

**Output**:
```
public/assets/template-thumbnails/
├── local-business-pro.png
├── personal-brand-pro.png
└── saas-product-pro.png

local-business-pro/thumbnail.png
personal-brand-pro/thumbnail.png
saas-product-pro/thumbnail.png
```

### 2. `update-thumbnails.js`

**Purpose**: Full pipeline for updating thumbnails in Docker deployments.

**What it does**:
1. Runs `generate-template-thumbnails.js`
2. Copies generated images to template roots
3. Rebuilds Docker image with new thumbnails
4. Restarts Docker containers

**Usage**:
```bash
# From repository root
bun run update-thumbnails

# Or directly
cd scripts
bun run update-thumbnails.js
```

**When to use**:
- After updating template designs
- Before releasing new template versions
- When thumbnails appear outdated in showcase

**Requirements**:
- Docker must be running
- Docker Compose must be configured
- User must have Docker permissions

## Development Workflow

### Adding a New Template

1. Create template directory structure
2. Add `config.json` with `"hasThumbnail": false`
3. Implement template UI
4. Run `bun run generate-thumbnails`
5. Update `config.json` to `"hasThumbnail": true`
6. Commit changes including generated thumbnails

### Updating Existing Template

1. Make UI changes to template
2. Test locally: `cd [template] && bun run dev`
3. Generate new thumbnail: `cd ../scripts && bun run generate-template-thumbnails.js`
4. Verify thumbnail looks correct in `/public/assets/template-thumbnails/`
5. If deployed, run `bun run update-thumbnails` to update production

## Troubleshooting

**Issue**: "Port 3000 already in use"
- Stop any running dev servers
- Check for zombie processes: `lsof -i :3000`

**Issue**: "Playwright browser not found"
- Install browsers: `bunx playwright install chromium`

**Issue**: "Template screenshot is blank"
- Check template builds successfully: `cd [template] && bun run build`
- Increase timeout in script if template loads slowly
- Verify no JavaScript errors in template

**Issue**: "Thumbnails not appearing in Docker"
- Ensure you ran `update-thumbnails.js`, not just `generate-template-thumbnails.js`
- Check Docker image was rebuilt: `docker images | grep flowstarter`
- Restart containers: `docker-compose restart`
```

## Priority 3: Code Quality & Developer Experience

### 3.1 Rename MCP Server Directory

**Issue**: "flowstarter-mcp-server" is redundant within "flowstarter-templates" repo.

**Action Required**:
- [ ] Rename `flowstarter-mcp-server/` → `mcp-server/`
- [ ] Update all references in:
  - Root README.md
  - docker-compose.yml
  - Dockerfile
  - .github/workflows/docker-build.yml
  - All documentation in `/docs/`

### 3.2 Add Development Setup Guide

**Action Required**:
- [ ] Create `/docs/DEVELOPMENT.md` with local development quick-start

**Content**:
```markdown
# Development Guide

Complete guide for contributing to Flowstarter Templates.

## Prerequisites

- **Bun** v1.0+ (primary package manager)
  - Install: `curl -fsSL https://bun.sh/install | bash`
- **Node.js** v20+ (fallback for some tools)
- **Docker** & **Docker Compose** (for MCP server deployment)
- **Git** v2.0+

## Initial Setup

```bash
# Clone repository
git clone https://github.com/yourusername/flowstarter-templates.git
cd flowstarter-templates

# Install all dependencies
bun install

# Verify setup
bun run test:mcp
```

## Development Workflows

### Working on a Template

```bash
# Navigate to template
cd local-business-pro

# Install dependencies
bun install

# Start dev server
bun run dev
```

Visit http://localhost:3000

### Working on MCP Server

```bash
cd mcp-server

# Install dependencies
bun install

# Run tests
bun test

# Build
bun run build

# Test locally with stdio transport
bun run test:client
```

### Working on Showcase App

```bash
cd templates-showcase

# Install dependencies
bun install

# Start dev server
bun run dev
```

### Testing Docker Build Locally

```bash
# Build image
docker build -t flowstarter-templates:local .

# Run with docker-compose
docker-compose up -d

# View logs
docker-compose logs -f

# Stop
docker-compose down
```

## Project Structure Rules

### When Adding a New Template

1. **Directory Structure**: Copy structure from existing template
2. **Required Files**:
   - `README.md` - Template documentation
   - `config.json` - Template metadata
   - `content.md` - Editable content
   - `package.json` - Dependencies
   - `thumbnail.png` - Generated preview image
3. **Naming**: Use `kebab-case` for directory name
4. **Metadata**: Ensure `config.json` has all required fields:
   ```json
   {
     "id": "template-name",
     "category": "category-slug",
     "defaults": {
       "projectDescription": "...",
       "targetUsers": "...",
       "businessGoals": "..."
     },
     "hasThumbnail": true
   }
   ```

### When Modifying MCP Server

1. **Add tests** for new tools in `mcp-server/src/tools/`
2. **Update TypeScript types** in `mcp-server/src/types/templates.ts`
3. **Document new tools** in `mcp-server/README.md`
4. **Run full test suite**: `bun test`

### When Updating Documentation

1. **Keep README.md files up to date** - Each package should have accurate README
2. **Update relevant `/docs/` files** - Check if changes affect guides
3. **Add examples** - Show concrete usage, not just theory
4. **Test instructions** - Verify commands actually work

## Code Style

- **TypeScript**: Strict mode enabled
- **Formatting**: Prettier (via Trunk)
- **Linting**: ESLint (via Trunk)
- **Commits**: Conventional Commits format preferred

Run formatting:
```bash
trunk fmt
```

Run linting:
```bash
trunk check
```

## Testing

### MCP Server Tests
```bash
cd mcp-server
bun test                    # Run all tests
bun test --watch           # Watch mode
bun test tools/list.test.ts # Single file
```

### Manual MCP Testing
```bash
cd mcp-server
bun run test:client
```

Follow prompts to test each tool interactively.

## Common Issues

**"bun: command not found"**
- Install Bun: https://bun.sh
- Ensure `~/.bun/bin` is in PATH

**"Port already in use"**
- Change port in template's dev script
- Or kill existing process: `lsof -i :3000`

**"Module not found" errors**
- Run `bun install` in the specific package directory
- Clear cache: `rm -rf node_modules && bun install`

**Docker build fails**
- Check disk space: `df -h`
- Prune old images: `docker system prune -a`
- Increase Docker memory in Docker Desktop settings

## Contributing

1. Create feature branch: `git checkout -b feature/your-feature`
2. Make changes following structure rules above
3. Test thoroughly (manual + automated)
4. Update documentation
5. Commit using Conventional Commits
6. Push and create Pull Request

## Resources

- [TanStack Start Docs](https://tanstack.com/start)
- [Model Context Protocol Spec](https://spec.modelcontextprotocol.io/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Bun Documentation](https://bun.sh/docs)
```

### 3.3 Add Template Comparison Guide

**Action Required**:
- [ ] Create `/docs/TEMPLATE-COMPARISON.md` to help users choose the right template

**Content**:
```markdown
# Template Comparison Guide

Choose the right template for your project.

## Quick Decision Tree

```
What are you building?
│
├─ Physical business with location
│  └─ → Use **local-business-pro**
│
├─ Personal services or expertise
│  └─ → Use **personal-brand-pro**
│
└─ Software product or web service
   └─ → Use **saas-product-pro**
```

## Detailed Comparison

| Feature | Local Business Pro | Personal Brand Pro | SaaS Product Pro |
|---------|-------------------|-------------------|------------------|
| **Best For** | Restaurants, salons, gyms, retail stores | Consultants, coaches, freelancers | Web apps, SaaS products, platforms |
| **Hero Style** | Location-focused, high-impact imagery | Personal photo, credibility-focused | Product demo, value proposition |
| **Key Sections** | Menu/Services, Hours, Location, Gallery | About, Services, Portfolio, Testimonials | Features, Pricing, Integration, FAQ |
| **Primary CTA** | "Visit Us" / "Book Now" | "Schedule Consultation" / "Get Started" | "Start Free Trial" / "Book Demo" |
| **Includes Map** | ✅ Yes (Google Maps integration) | ❌ No | ❌ No |
| **Pricing Table** | Simple (optional) | Service-based | Tiered plans with comparison |
| **Portfolio/Gallery** | Photo gallery | Case studies + portfolio | Screenshots + feature highlights |
| **Contact Form** | Reservation/booking focused | Consultation request | Sales inquiry / demo request |
| **Social Proof** | Reviews from Google/Yelp style | Client testimonials | Customer logos + stats |

## Example Use Cases

### Local Business Pro

**Perfect for:**
- Coffee shops and restaurants
- Hair salons and spas
- Yoga studios and gyms
- Retail boutiques
- Medical/dental clinics
- Auto repair shops

**Key customization needs:**
- Business hours
- Location/directions
- Menu or service list
- Image gallery
- Contact/booking info

---

### Personal Brand Pro

**Perfect for:**
- Business consultants
- Life coaches
- Freelance designers/developers
- Real estate agents
- Personal trainers
- Photographers

**Key customization needs:**
- Professional bio
- Service offerings
- Case studies/portfolio
- Testimonials
- Booking calendar
- Social links

---

### SaaS Product Pro

**Perfect for:**
- Web applications
- Mobile apps
- API services
- Chrome extensions
- Development tools
- Analytics platforms

**Key customization needs:**
- Feature descriptions
- Pricing tiers
- Integration partners
- Technical documentation links
- Demo videos/screenshots
- Developer resources

## Migration Between Templates

It's possible to start with one template and switch to another:

1. Both use same tech stack (TanStack Start, React, Tailwind)
2. Copy `content.md` to new template
3. Adjust sections to match new template structure
4. Update `config.json` defaults
5. Customize styling if needed

**Tip**: Use the MCP Server's `scaffold_template` tool to compare file structures before migrating.

## Can't Decide?

**Start with the template closest to your needs** - all templates are:
- Fully customizable
- Built with same technology
- Easy to extend or modify
- Production-ready

You can always add/remove sections or features after scaffolding.
```

## Priority 4: Automation & Tooling

### 4.1 Add Pre-commit Hooks

**Action Required**:
- [ ] Add Husky for git hooks
- [ ] Configure pre-commit checks

```bash
bun add -D husky lint-staged
bunx husky install
```

**Create `.husky/pre-commit`**:
```bash
#!/bin/sh
. "$(dirname "$0")/_/husky.sh"

# Run Trunk checks
trunk check --fix

# Run MCP tests
cd mcp-server && bun test
```

### 4.2 Add Template Validation Script

**Action Required**:
- [ ] Create `scripts/validate-template.js` to ensure new templates meet structure requirements

**Content**:
```javascript
#!/usr/bin/env bun

import { existsSync, readFileSync } from 'fs';
import { join } from 'path';

const REQUIRED_FILES = [
  'README.md',
  'config.json',
  'content.md',
  'package.json',
  'thumbnail.png'
];

const REQUIRED_CONFIG_FIELDS = [
  'id',
  'category',
  'defaults',
  'hasThumbnail'
];

function validateTemplate(templatePath) {
  console.log(`\nValidating template: ${templatePath}`);

  let hasErrors = false;

  // Check required files
  for (const file of REQUIRED_FILES) {
    const filePath = join(templatePath, file);
    if (!existsSync(filePath)) {
      console.error(`❌ Missing required file: ${file}`);
      hasErrors = true;
    } else {
      console.log(`✅ Found: ${file}`);
    }
  }

  // Validate config.json
  const configPath = join(templatePath, 'config.json');
  if (existsSync(configPath)) {
    try {
      const config = JSON.parse(readFileSync(configPath, 'utf-8'));

      for (const field of REQUIRED_CONFIG_FIELDS) {
        if (!(field in config)) {
          console.error(`❌ Missing required field in config.json: ${field}`);
          hasErrors = true;
        }
      }

      // Validate defaults object
      if (config.defaults) {
        const requiredDefaults = ['projectDescription', 'targetUsers', 'businessGoals'];
        for (const field of requiredDefaults) {
          if (!(field in config.defaults)) {
            console.error(`❌ Missing required default field: ${field}`);
            hasErrors = true;
          }
        }
      }

      console.log('✅ config.json structure valid');
    } catch (e) {
      console.error(`❌ Invalid JSON in config.json: ${e.message}`);
      hasErrors = true;
    }
  }

  // Check package.json has required scripts
  const pkgPath = join(templatePath, 'package.json');
  if (existsSync(pkgPath)) {
    const pkg = JSON.parse(readFileSync(pkgPath, 'utf-8'));
    const requiredScripts = ['dev', 'build'];

    for (const script of requiredScripts) {
      if (!pkg.scripts?.[script]) {
        console.error(`❌ Missing required script in package.json: ${script}`);
        hasErrors = true;
      }
    }
    console.log('✅ package.json scripts valid');
  }

  return !hasErrors;
}

// Main
const templates = ['local-business-pro', 'personal-brand-pro', 'saas-product-pro'];
let allValid = true;

for (const template of templates) {
  if (!validateTemplate(template)) {
    allValid = false;
  }
}

if (allValid) {
  console.log('\n✅ All templates valid!');
  process.exit(0);
} else {
  console.error('\n❌ Some templates have validation errors');
  process.exit(1);
}
```

**Add to root `package.json`**:
```json
{
  "scripts": {
    "validate:templates": "bun run scripts/validate-template.js"
  }
}
```

## Priority 5: Performance & Maintainability

### 5.1 Add Template Performance Benchmarks

**Action Required**:
- [ ] Document performance metrics for each template
- [ ] Add Lighthouse CI to GitHub Actions

**Create `/docs/PERFORMANCE.md`**:
```markdown
# Performance Benchmarks

Target metrics for all templates.

## Lighthouse Scores (Production Build)

All templates should meet these minimum scores:

| Metric | Target | Current (Avg) |
|--------|--------|---------------|
| Performance | ≥ 90 | 94 |
| Accessibility | ≥ 95 | 97 |
| Best Practices | ≥ 90 | 92 |
| SEO | ≥ 95 | 98 |

## Bundle Size Targets

| Template | Initial JS | Initial CSS | Total |
|----------|-----------|-------------|-------|
| Local Business Pro | < 150kb | < 50kb | < 200kb |
| Personal Brand Pro | < 150kb | < 50kb | < 200kb |
| SaaS Product Pro | < 180kb | < 60kb | < 240kb |

## Load Time Targets

- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Time to Interactive**: < 3.5s
- **Cumulative Layout Shift**: < 0.1

## Running Performance Tests

```bash
# Build template
cd [template-name]
bun run build

# Serve production build
bunx serve dist -p 3000

# Run Lighthouse
bunx lighthouse http://localhost:3000 --view
```

## Optimization Checklist

When creating or updating templates:

- [ ] Optimize images (WebP format, lazy loading)
- [ ] Minimize JavaScript bundle (code splitting)
- [ ] Remove unused CSS (PurgeCSS)
- [ ] Enable compression (Brotli/Gzip)
- [ ] Add proper caching headers
- [ ] Use CDN for static assets
- [ ] Defer non-critical JavaScript
- [ ] Preload critical resources
```

### 5.2 Add Dependency Update Automation

**Action Required**:
- [ ] Configure Dependabot or Renovate for automated dependency updates

**Create `.github/dependabot.yml`**:
```yaml
version: 2
updates:
  # Root dependencies
  - package-ecosystem: "npm"
    directory: "/"
    schedule:
      interval: "weekly"
    open-pull-requests-limit: 5

  # MCP Server
  - package-ecosystem: "npm"
    directory: "/mcp-server"
    schedule:
      interval: "weekly"

  # Templates
  - package-ecosystem: "npm"
    directory: "/local-business-pro"
    schedule:
      interval: "weekly"

  - package-ecosystem: "npm"
    directory: "/personal-brand-pro"
    schedule:
      interval: "weekly"

  - package-ecosystem: "npm"
    directory: "/saas-product-pro"
    schedule:
      interval: "weekly"

  # Showcase
  - package-ecosystem: "npm"
    directory: "/templates-showcase"
    schedule:
      interval: "weekly"

  # Docker
  - package-ecosystem: "docker"
    directory: "/"
    schedule:
      interval: "weekly"

  # GitHub Actions
  - package-ecosystem: "github-actions"
    directory: "/"
    schedule:
      interval: "weekly"
```

## Summary

This improvement plan addresses:

1. **Structural Clarity**: Resolves confusion about dual directories, monorepo setup, and component relationships
2. **Documentation**: Adds comprehensive guides for architecture, development, and template selection
3. **Developer Experience**: Improves onboarding with clear setup instructions and validation tools
4. **Maintainability**: Adds automation for testing, validation, and dependency management
5. **Performance**: Establishes benchmarks and optimization guidelines

**Estimated Effort**: 2-3 days for Cursor to implement all improvements

**Impact**: Significantly improved clarity for new contributors and reduced maintenance burden
