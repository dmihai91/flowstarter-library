# Add Bun to Windows PATH permanently
# Run this script once after installing Bun

Write-Host "🔧 Adding Bun to Windows PATH..." -ForegroundColor Cyan

$bunPath = "C:\Users\$env:USERNAME\.bun\bin"

# Check if Bun is installed
if (-not (Test-Path $bunPath)) {
    Write-Host "❌ Bun not found at: $bunPath" -ForegroundColor Red
    Write-Host "   Please install Bun first:" -ForegroundColor Yellow
    Write-Host "   powershell -c `"irm bun.sh/install.ps1 | iex`"" -ForegroundColor Yellow
    exit 1
}

# Get current user PATH
$currentPath = [Environment]::GetEnvironmentVariable("Path", "User")

# Check if Bun is already in PATH
if ($currentPath -like "*$bunPath*") {
    Write-Host "✅ Bun is already in PATH" -ForegroundColor Green
    Write-Host "   Current version: $(bun --version)" -ForegroundColor Gray
    exit 0
}

# Add Bun to PATH
$newPath = "$bunPath;$currentPath"
[Environment]::SetEnvironmentVariable("Path", $newPath, "User")

Write-Host "✅ Bun added to PATH successfully!" -ForegroundColor Green
Write-Host "   Path: $bunPath" -ForegroundColor Gray
Write-Host ""
Write-Host "⚠️  IMPORTANT: Restart your terminal for changes to take effect" -ForegroundColor Yellow
Write-Host ""
Write-Host "After restarting, verify with:" -ForegroundColor Cyan
Write-Host "   bun --version" -ForegroundColor White
