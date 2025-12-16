# Sevalla Deployment Script
# Deploys flowstarter-mcp-server to Sevalla hosting

$ErrorActionPreference = "Stop"

# Configuration
$SEVALLA_API_KEY = $env:SEVALLA_API_KEY
if (-not $SEVALLA_API_KEY) {
    Write-Error "SEVALLA_API_KEY environment variable not set"
    exit 1
}

$PROJECT_NAME = "flowstarter-mcp-server"
$SEVALLA_API_URL = "https://api.sevalla.com/v1"

Write-Host "🚀 Deploying to Sevalla..." -ForegroundColor Cyan

# Create deployment package
Write-Host "📦 Creating deployment package..." -ForegroundColor Yellow

# Create a temporary directory for deployment files
$TEMP_DIR = Join-Path $env:TEMP "sevalla-deploy-$(Get-Date -Format 'yyyyMMddHHmmss')"
New-Item -ItemType Directory -Path $TEMP_DIR -Force | Out-Null

try {
    # Copy necessary files
    Copy-Item -Path "Dockerfile" -Destination $TEMP_DIR -Force
    Copy-Item -Path "docker-compose.yml" -Destination $TEMP_DIR -Force
    Copy-Item -Path "flowstarter-mcp-server" -Destination $TEMP_DIR -Recurse -Force
    Copy-Item -Path "local-business-pro" -Destination $TEMP_DIR -Recurse -Force
    Copy-Item -Path "personal-brand-pro" -Destination $TEMP_DIR -Recurse -Force
    Copy-Item -Path "saas-product-pro" -Destination $TEMP_DIR -Recurse -Force
    
    Write-Host "✅ Deployment package created" -ForegroundColor Green

    # Create tarball for upload
    Write-Host "📤 Creating archive..." -ForegroundColor Yellow
    $ARCHIVE_PATH = Join-Path $env:TEMP "$PROJECT_NAME-deploy.tar.gz"
    
    # Use tar if available (Windows 10+)
    if (Get-Command tar -ErrorAction SilentlyContinue) {
        Set-Location $TEMP_DIR
        tar -czf $ARCHIVE_PATH .
        Set-Location $PSScriptRoot
        Write-Host "✅ Archive created: $ARCHIVE_PATH" -ForegroundColor Green
    } else {
        Write-Host "⚠️  tar command not found. Using PowerShell compression..." -ForegroundColor Yellow
        $ZIP_PATH = Join-Path $env:TEMP "$PROJECT_NAME-deploy.zip"
        Compress-Archive -Path "$TEMP_DIR\*" -DestinationPath $ZIP_PATH -Force
        Write-Host "✅ Archive created: $ZIP_PATH" -ForegroundColor Green
        $ARCHIVE_PATH = $ZIP_PATH
    }

    # Deploy to Sevalla
    Write-Host "🌐 Uploading to Sevalla..." -ForegroundColor Yellow
    
    $headers = @{
        "Authorization" = "Bearer $SEVALLA_API_KEY"
        "Content-Type" = "multipart/form-data"
    }

    # Note: Sevalla's actual API endpoint may vary
    # This script provides the structure - you may need to adjust based on Sevalla's documentation
    Write-Host ""
    Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
    Write-Host "⚠️  Manual Deployment Required" -ForegroundColor Yellow
    Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Sevalla typically requires deployment through their web dashboard." -ForegroundColor White
    Write-Host ""
    Write-Host "📋 Next Steps:" -ForegroundColor Cyan
    Write-Host "1. Log in to Sevalla dashboard: https://my.sevalla.com" -ForegroundColor White
    Write-Host "2. Navigate to 'Containers' or 'Docker' section" -ForegroundColor White
    Write-Host "3. Create new container with these settings:" -ForegroundColor White
    Write-Host ""
    Write-Host "   Container Name: $PROJECT_NAME" -ForegroundColor Gray
    Write-Host "   Port Mapping: 3000:3001" -ForegroundColor Gray
    Write-Host ""
    Write-Host "   Environment Variables:" -ForegroundColor Gray
    Write-Host "   - NODE_ENV=production" -ForegroundColor Gray
    Write-Host "   - CLERK_SECRET_KEY=sk_test_ChZCDQnu7NRvFZVfNvyEUYh9MUhRLfzuxa1IMWPWyf" -ForegroundColor Gray
    Write-Host "   - CLERK_PUBLISHABLE_KEY=pk_test_bmV4dC13b29kY29jay00NS5jbGVyay5hY2NvdW50cy5kZXYk" -ForegroundColor Gray
    Write-Host "   - DISABLE_AUTH=true" -ForegroundColor Gray
    Write-Host "   - HTTP_PORT=3001" -ForegroundColor Gray
    Write-Host "   - HTTP_HOST=0.0.0.0" -ForegroundColor Gray
    Write-Host "   - CORS_ORIGIN=*" -ForegroundColor Gray
    Write-Host ""
    Write-Host "4. Upload deployment archive: $ARCHIVE_PATH" -ForegroundColor White
    Write-Host "5. Start the container" -ForegroundColor White
    Write-Host ""
    Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "📁 Deployment files ready at: $TEMP_DIR" -ForegroundColor Green
    Write-Host "📦 Archive available at: $ARCHIVE_PATH" -ForegroundColor Green
    Write-Host ""
    
    # Alternative: Start Docker Desktop and build image
    Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
    Write-Host "🐳 Alternative: Docker Deployment" -ForegroundColor Yellow
    Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "If you have Docker installed, you can:" -ForegroundColor White
    Write-Host "1. Start Docker Desktop" -ForegroundColor White
    Write-Host "2. Run: docker build -t flowstarter-mcp-server:latest ." -ForegroundColor Gray
    Write-Host "3. Tag: docker tag flowstarter-mcp-server:latest yourusername/flowstarter-mcp-server:latest" -ForegroundColor Gray
    Write-Host "4. Push: docker push yourusername/flowstarter-mcp-server:latest" -ForegroundColor Gray
    Write-Host "5. Deploy from Sevalla dashboard using the pushed image" -ForegroundColor White
    Write-Host ""

} finally {
    # Cleanup is optional - keep files for manual upload
    Write-Host "💡 Tip: Deployment files preserved for manual upload" -ForegroundColor Cyan
}

Write-Host "✨ Deployment preparation complete!" -ForegroundColor Green
