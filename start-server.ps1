# ============================================================
# start-server.ps1
# Dev server launcher with portable Node.js injection
# ASCII-only - safe for Windows PowerShell default encoding
# ============================================================

$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$parentDir   = Split-Path -Parent $projectRoot

# ------------------------------------------------------------------
# STEP 1: Find and inject portable Node.js into PATH (session only)
# ------------------------------------------------------------------
$nodeFolder = Get-ChildItem -Path $parentDir -Directory |
              Where-Object { $_.Name -match '^node' } |
              Select-Object -First 1

if ($nodeFolder) {
    Write-Host "[INFO] Found portable Node folder: $($nodeFolder.FullName)"
    $env:PATH = "$($nodeFolder.FullName);$env:PATH"
} else {
    Write-Host "[WARN] No folder starting with 'node' found in: $parentDir"
    Write-Host "[WARN] Continuing - assuming Node.js is installed system-wide."
}

# ------------------------------------------------------------------
# STEP 2: Verify node and npm are accessible
# ------------------------------------------------------------------
$nodeCmd = Get-Command node -ErrorAction SilentlyContinue
$npmCmd  = Get-Command npm  -ErrorAction SilentlyContinue

if (-not $nodeCmd) {
    Write-Host ""
    Write-Host "[ERROR] 'node' not found. Install Node.js or place a portable"
    Write-Host "        Node folder (name starting with 'node') next to this project."
    Read-Host "Press Enter to exit"
    exit 1
}

if (-not $npmCmd) {
    Write-Host ""
    Write-Host "[ERROR] 'npm' not found. The Node.js installation may be incomplete."
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host "[OK] node: $(node --version)   npm: $(npm --version)"

# ------------------------------------------------------------------
# STEP 3: Auto-install dependencies if node_modules is missing
# ------------------------------------------------------------------
$nodeModules = Join-Path $projectRoot "node_modules"

if (-not (Test-Path $nodeModules)) {
    Write-Host ""
    Write-Host "[INFO] node_modules not found. Running npm install..."
    Set-Location $projectRoot
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host ""
        Write-Host "[ERROR] npm install failed with exit code $LASTEXITCODE."
        Read-Host "Press Enter to exit"
        exit 1
    }
    Write-Host "[OK] npm install completed successfully."
}

# ------------------------------------------------------------------
# STEP 4: Start dev server (Vite --open handles browser launch)
# ------------------------------------------------------------------
Write-Host ""
Write-Host "[INFO] Starting dev server..."
Set-Location $projectRoot
npm run dev -- --open
