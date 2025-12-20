#!/bin/bash

# Dev script - polls for file changes and rebuilds Docker

# Poll interval in seconds
POLL_INTERVAL=2

# Watch directories
SHOWCASE_PATHS=(
    "templates-showcase/src"
    "flowstarter-mcp-server/src"
    "templates-showcase/index.html"
    "templates-showcase/vite.config.ts"
    "templates-showcase/tailwind.config.js"
)

# Function to get showcase hash
get_showcase_hash() {
    find "${SHOWCASE_PATHS[@]}" -type f -print0 | sort -z | xargs -0 md5sum | md5sum
}

# Function to get templates hash (excluding node_modules, dist, etc)
get_templates_hash() {
    find "templates" -type f \
        -not -path "*/node_modules/*" \
        -not -path "*/dist/*" \
        -not -path "*/.next/*" \
        \( -name "*.ts" -o -name "*.tsx" -o -name "*.js" -o -name "*.jsx" -o -name "*.css" -o -name "*.html" -o -name "*.json" -o -name "*.md" \) \
        -print0 | sort -z | xargs -0 md5sum | md5sum
}

update_thumbnails() {
    echo ""
    echo "====================================="
    echo " Templates Changed! Updating... "
    echo "====================================="
    
    echo "Running thumbnail generation & docker rebuild..."
    npm run thumbnails:update
    
    if [ $? -eq 0 ]; then
        echo "Templates updated successfully!"
    else
        echo "Template update FAILED"
    fi
    echo "====================================="
}

do_rebuild() {
    echo ""
    echo "====================================="
    echo " Code Changed! Rebuilding... "
    echo "====================================="
    
    # Build showcase
    echo "Building showcase..."
    (cd templates-showcase && bun run build)
    if [ $? -ne 0 ]; then
         echo "Showcase build failed"
         return 1
    fi

    # Rebuild and restart docker
    echo "Rebuilding and restarting Docker..."
    docker-compose build
    docker-compose down
    docker-compose up -d

    echo "Done!"
}

# Initial state
last_showcase_hash=$(get_showcase_hash)
last_templates_hash=$(get_templates_hash)

echo "Watching files..."

# Main loop
while true; do
    current_templates_hash=$(get_templates_hash)
    if [ "$current_templates_hash" != "$last_templates_hash" ]; then
        last_templates_hash=$current_templates_hash
        # Update showcase hash too to avoid double trigger
        last_showcase_hash=$(get_showcase_hash)
        update_thumbnails
        sleep $POLL_INTERVAL
        continue
    fi

    current_showcase_hash=$(get_showcase_hash)
    if [ "$current_showcase_hash" != "$last_showcase_hash" ]; then
        last_showcase_hash=$current_showcase_hash
        do_rebuild
    fi

    sleep $POLL_INTERVAL
done