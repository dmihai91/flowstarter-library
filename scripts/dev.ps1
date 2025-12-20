# Dev script - polls for file changes and rebuilds Docker
param(
    [int]$PollInterval = 2
)

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location "$scriptDir\.."

$showcaseWatchPaths = @(
    ".\templates-showcase\src",
    ".\flowstarter-mcp-server\src",
    ".\templates-showcase\index.html",
    ".\templates-showcase\vite.config.ts",
    ".\templates-showcase\tailwind.config.js"
)

$templateWatchPaths = @(
    ".\templates"
)

function Get-PathHash($paths, $excludePattern) {
    $files = @()
    foreach ($path in $paths) {
        if (Test-Path $path) {
            $item = Get-Item $path
            if ($item.PSIsContainer) {
                # More efficient exclusion if possible, but for now filtering after list
                $allItems = Get-ChildItem -Path $path -Recurse -Include "*.ts","*.tsx","*.js","*.jsx","*.css","*.html","*.json","*.md" -File
                if ($excludePattern) {
                    $files += $allItems | Where-Object { $_.FullName -notmatch $excludePattern }
                } else {
                    $files += $allItems
                }
            } else {
                $files += $item
            }
        }
    }
    
    $hashData = $files | ForEach-Object { "$($_.FullName)|$($_.LastWriteTime)" }
    return ($hashData -join "`n")
}

function Update-Thumbnails {
    Write-Host ""
    Write-Host "=====================================" -ForegroundColor Magenta
    Write-Host " Templates Changed! Updating... " -ForegroundColor Yellow
    Write-Host "=====================================" -ForegroundColor Magenta
    
    Write-Host "Running thumbnail generation & docker rebuild..." -ForegroundColor Gray
    # Call the node script which handles screenshots + docker rebuild
    npm run thumbnails:update
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "Templates updated successfully!" -ForegroundColor Green
    } else {
        Write-Host "Template update FAILED" -ForegroundColor Red
    }
    Write-Host "=====================================" -ForegroundColor Magenta
}

function Do-Rebuild {
    Write-Host ""
    Write-Host "=====================================" -ForegroundColor Cyan
    Write-Host " Code Changed! Rebuilding... " -ForegroundColor Yellow
    Write-Host "=====================================" -ForegroundColor Cyan
    
    # Build showcase
    Write-Host "Building showcase..." -ForegroundColor Gray
    Push-Location templates-showcase
    bun run build
    $showcaseResult = $LASTEXITCODE
    Pop-Location
    
    if ($showcaseResult -ne 0) {
        Write-Host "Showcase build FAILED" -ForegroundColor Red
        return
    }
    Write-Host "✓ Showcase built" -ForegroundColor Green
    
    # Build Docker (this takes ~3 minutes, show progress)
    Write-Host "Building Docker image (this may take a few minutes)..." -ForegroundColor Yellow
    docker-compose build
    
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Docker build FAILED" -ForegroundColor Red
        return
    }
    Write-Host "✓ Docker built" -ForegroundColor Green
    
    # Restart
    Write-Host "Restarting containers..." -ForegroundColor Gray
    docker-compose down
    docker-compose up -d
    
    Write-Host "Done! http://localhost:3001" -ForegroundColor Green
    Write-Host "=====================================" -ForegroundColor Cyan
}

# Initial state
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host " Dev Watcher Started" -ForegroundColor Green
Write-Host " Polling every ${PollInterval}s" -ForegroundColor Gray
Write-Host " Press Ctrl+C to stop" -ForegroundColor Gray
Write-Host "=====================================" -ForegroundColor Cyan

$lastShowcaseHash = Get-PathHash $showcaseWatchPaths
$lastTemplatesHash = Get-PathHash $templateWatchPaths "node_modules|dist|\.next"

Write-Host "Watching..." -ForegroundColor Gray

while ($true) {
    Start-Sleep -Seconds $PollInterval
    
    $currentTemplatesHash = Get-PathHash $templateWatchPaths "node_modules|dist|\.next"
    if ($currentTemplatesHash -ne $lastTemplatesHash) {
        $lastTemplatesHash = $currentTemplatesHash
        # If templates change, we do the full thumbnail update (which includes docker rebuild)
        # We also update showcase hash to prevent double trigger if they happened simultaneously
        $lastShowcaseHash = Get-PathHash $showcaseWatchPaths 
        Update-Thumbnails
        continue
    }

    $currentShowcaseHash = Get-PathHash $showcaseWatchPaths
    if ($currentShowcaseHash -ne $lastShowcaseHash) {
        $lastShowcaseHash = $currentShowcaseHash
        Do-Rebuild
    }
}
