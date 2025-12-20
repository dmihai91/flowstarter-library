# Quick Docker Rebuild Script
# Rebuilds showcase, Docker image, and restarts containers

$ErrorActionPreference = "Stop"
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location "$scriptDir\.."

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host " Quick Docker Rebuild" -ForegroundColor Yellow
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Step 1: Build Showcase
Write-Host "[1/3] Building showcase..." -ForegroundColor Yellow
Push-Location templates-showcase
bun run build
$showcaseResult = $LASTEXITCODE
Pop-Location

if ($showcaseResult -ne 0) {
    Write-Host "Showcase build FAILED" -ForegroundColor Red
    exit 1
}
Write-Host "Done: Showcase built" -ForegroundColor Green
Write-Host ""

# Step 2: Build Docker Image
Write-Host "[2/3] Building Docker image (this may take a few minutes)..." -ForegroundColor Yellow
docker-compose build

if ($LASTEXITCODE -ne 0) {
    Write-Host "Docker build FAILED" -ForegroundColor Red
    exit 1
}
Write-Host "Done: Docker image built" -ForegroundColor Green
Write-Host ""

# Step 3: Restart Containers
Write-Host "[3/3] Restarting containers..." -ForegroundColor Yellow
docker-compose down
docker-compose up -d

if ($LASTEXITCODE -ne 0) {
    Write-Host "Container restart FAILED" -ForegroundColor Red
    exit 1
}
Write-Host "Done: Containers restarted" -ForegroundColor Green
Write-Host ""

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Rebuild Complete!" -ForegroundColor Green
Write-Host "Server: http://localhost:3001" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Show running containers
Write-Host "Running containers:" -ForegroundColor Gray
docker-compose ps
