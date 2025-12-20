# Build the template
Set-Location start
vinxi build
Set-Location ..

# Copy build output to root
if (!(Test-Path .vinxi\build)) {
    New-Item -ItemType Directory -Force .vinxi\build
}
Copy-Item -Recurse -Force start\.vinxi\build\client .vinxi\build\client
