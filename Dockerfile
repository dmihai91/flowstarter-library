# Flowstarter Library - Docker Image
# Contains MCP server, template showcase, and all website templates

FROM oven/bun:1-alpine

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

# Build React + Vite showcase app
WORKDIR /showcase
COPY templates-showcase/package.json ./
RUN bun install
COPY templates-showcase/ ./
RUN bun run build

# Copy built showcase app to public directory
WORKDIR /app
RUN mkdir -p public
RUN cp -r /showcase/dist/* public/

# Remove dev dependencies and source files to reduce image size
RUN bun install --production && rm -rf src tsconfig.json

# Copy templates directory from repository root
COPY templates ../templates

# Set environment variables (override these at runtime)
ENV NODE_ENV=production
ENV HTTP_PORT=3001
ENV HTTP_HOST=0.0.0.0
ENV CORS_ORIGIN=*

# Expose port for HTTP transport
EXPOSE 3001

# Run the MCP server in HTTP mode by default
CMD ["bun", "run", "build/index.js", "--mode=http"]
