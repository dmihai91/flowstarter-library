# Use Bun as base image
FROM oven/bun:1-alpine

# Set working directory
WORKDIR /app

# Copy package files from flowstarter-mcp-server directory
COPY flowstarter-mcp-server/package*.json ./
COPY flowstarter-mcp-server/bun.lockb* ./
COPY flowstarter-mcp-server/tsconfig.json ./

# Install all dependencies (including TypeScript for building)
RUN bun install

# Copy source code from flowstarter-mcp-server directory
COPY flowstarter-mcp-server/src ./src

# Build TypeScript
RUN bun run build

# Build showcase app
WORKDIR /showcase
COPY templates-showcase/package*.json ./
COPY templates-showcase/bun.lockb* ./
RUN bun install
COPY templates-showcase/ ./
RUN bun run build

# Back to app directory
WORKDIR /app

# Copy built showcase to public directory
RUN mkdir -p public && cp -r /showcase/.output/public/* public/

# Remove dev dependencies and source files to reduce image size
RUN bun install --production && rm -rf src tsconfig.json

# Copy templates from repository root (build context)
# The MCP server expects templates in the parent directory
COPY local-business-pro ../local-business-pro
COPY personal-brand-pro ../personal-brand-pro
COPY saas-product-pro ../saas-product-pro

# Set environment variables (override these at runtime)
ENV NODE_ENV=production
ENV CLERK_SECRET_KEY=""
ENV CLERK_PUBLISHABLE_KEY=""
ENV HTTP_PORT=3001
ENV HTTP_HOST=0.0.0.0
ENV CORS_ORIGIN=*

# Expose port for HTTP transport
EXPOSE 3001

# Run the MCP server in HTTP mode by default
CMD ["bun", "run", "build/index.js", "--mode=http"]
