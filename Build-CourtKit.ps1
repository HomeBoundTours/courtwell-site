#Requires -Version 5.1
Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

function Write-Step { param($msg) Write-Host "`n> $msg" -ForegroundColor Cyan }
function Write-OK   { param($msg) Write-Host "  [OK]  $msg" -ForegroundColor Green }
function Write-Warn { param($msg) Write-Host "  [!]   $msg" -ForegroundColor Yellow }
function Write-Fail { param($msg) Write-Host "  [X]   $msg" -ForegroundColor Red }

function Test-Command {
    param([string]$Name)
    return $null -ne (Get-Command $Name -ErrorAction SilentlyContinue)
}

$ScriptDir  = if ($PSScriptRoot) { $PSScriptRoot } else { (Get-Location).Path }
$ContentDir = Join-Path $ScriptDir "content"
$DocxScript = Join-Path $ContentDir "build_proposal.js"
$XlsxScript = Join-Path $ContentDir "build_estimator.py"
$SurveyDir  = Join-Path $ScriptDir "site-surveys"
$DocxOutput = Join-Path $SurveyDir "Prestige-Court-Proposal-Template.docx"
$XlsxOutput = Join-Path $SurveyDir "Prestige-Court-Cost-Estimator.xlsx"

$DocxBuilt = $false
$XlsxBuilt = $false

# ── Preflight checks ──────────────────────────────────────────────────────────
Write-Step "Checking project files..."
if (-not (Test-Path $ContentDir))  { Write-Fail "Missing folder: $ContentDir";  exit 1 }
if (-not (Test-Path $DocxScript))  { Write-Fail "Missing script: $DocxScript";  exit 1 }
if (-not (Test-Path $XlsxScript))  { Write-Fail "Missing script: $XlsxScript";  exit 1 }
Write-OK "Build scripts found"

# ── Node check ────────────────────────────────────────────────────────────────
Write-Step "Checking Node.js..."
$NodeOk = $false
$NpmCmd = $null

if (Test-Command "node") {
    $nodeVer = & node --version 2>&1
    $NodeOk  = $true
    Write-OK "Node: $nodeVer"
} else {
    Write-Fail "Node.js not found. Install from: https://nodejs.org/"
}

if ($NodeOk) {
    if     (Test-Command "npm.cmd") { $NpmCmd = "npm.cmd" }
    elseif (Test-Command "npm")     { $NpmCmd = "npm"     }
    if (-not $NpmCmd) {
        Write-Fail "npm not found in PATH"
        $NodeOk = $false
    } else {
        Write-OK "npm: $NpmCmd"
    }
}

# ── Python check ──────────────────────────────────────────────────────────────
Write-Step "Checking Python 3..."
$PythonOk   = $false
$PythonExe  = $null
$PythonArgs = @()

# Try py launcher first (Windows standard), then python3/python
$candidates = @(
    @{ exe = "py";      args = @("-3") },
    @{ exe = "python3"; args = @()     },
    @{ exe = "python";  args = @()     }
)

foreach ($c in $candidates) {
    if (-not (Test-Command $c.exe)) { continue }
    $verOut = & $c.exe @($c.args) --version 2>&1
    if ($LASTEXITCODE -eq 0 -and "$verOut" -match "Python 3") {
        $PythonOk   = $true
        $PythonExe  = $c.exe
        $PythonArgs = $c.args
        Write-OK "Python: $verOut  ($($c.exe))"
        break
    }
}

if (-not $PythonOk) {
    Write-Warn "Python 3 not found — XLSX build will be skipped."
    Write-Warn "Fix: install Python 3 from https://python.org or enable the py launcher."
}

# ── Build DOCX ────────────────────────────────────────────────────────────────
if ($NodeOk) {
    Write-Step "Building DOCX proposal template..."
    Push-Location $ContentDir
    try {
        $pkgJson   = Join-Path $ContentDir "package.json"
        $nodeModules = Join-Path $ContentDir "node_modules"

        if (-not (Test-Path $nodeModules)) {
            Write-Host "  Installing npm dependencies..." -ForegroundColor DarkGray
            & $NpmCmd install --prefer-offline 2>&1 | ForEach-Object { Write-Host "    $_" -ForegroundColor DarkGray }
            if ($LASTEXITCODE -ne 0) { throw "npm install failed (exit $LASTEXITCODE)" }
        } else {
            Write-OK "node_modules already present — skipping install"
        }

        $result = & node build_proposal.js 2>&1
        if ($LASTEXITCODE -ne 0) { throw "node exited with code $LASTEXITCODE`n$result" }

    } catch {
        Write-Fail "DOCX build error: $_"
        $NodeOk = $false   # mark failed so summary is accurate
    } finally {
        Pop-Location
    }

    if (Test-Path $DocxOutput) {
        $size = [math]::Round((Get-Item $DocxOutput).Length / 1KB, 1)
        Write-OK "DOCX built: $DocxOutput  (${size} KB)"
        $DocxBuilt = $true
    } elseif ($NodeOk) {
        Write-Fail "DOCX file was not created — check script output above"
    }
}

# ── Build XLSX ────────────────────────────────────────────────────────────────
if ($PythonOk) {
    Write-Step "Building XLSX cost estimator..."
    Push-Location $ContentDir
    try {
        # Ensure openpyxl is available
        $checkLib = & $PythonExe @PythonArgs -c "import openpyxl" 2>&1
        if ($LASTEXITCODE -ne 0) {
            Write-Host "  Installing openpyxl..." -ForegroundColor DarkGray
            & $PythonExe @PythonArgs -m pip install openpyxl --quiet
            if ($LASTEXITCODE -ne 0) { throw "pip install openpyxl failed" }
        } else {
            $libVer = & $PythonExe @PythonArgs -c "import openpyxl; print(openpyxl.__version__)" 2>&1
            Write-OK "openpyxl $libVer"
        }

        $result = & $PythonExe @PythonArgs build_estimator.py 2>&1
        if ($LASTEXITCODE -ne 0) { throw "Python exited with code $LASTEXITCODE`n$result" }

    } catch {
        Write-Fail "XLSX build error: $_"
        $PythonOk = $false
    } finally {
        Pop-Location
    }

    if (Test-Path $XlsxOutput) {
        $size = [math]::Round((Get-Item $XlsxOutput).Length / 1KB, 1)
        Write-OK "XLSX built: $XlsxOutput  (${size} KB)"
        $XlsxBuilt = $true
    } elseif ($PythonOk) {
        Write-Fail "XLSX file was not created — check script output above"
    }
}

# ── Summary ───────────────────────────────────────────────────────────────────
Write-Host ""
Write-Host "─────────────────────────────────────────" -ForegroundColor DarkGray
if ($DocxBuilt -and $XlsxBuilt) {
    Write-Host "  All files built successfully." -ForegroundColor Green
    Write-Host ""
    Write-Host "  DOCX → $DocxOutput" -ForegroundColor White
    Write-Host "  XLSX → $XlsxOutput" -ForegroundColor White
} elseif ($DocxBuilt -or $XlsxBuilt) {
    Write-Warn "Partial build — check warnings above."
    if ($DocxBuilt) { Write-Host "  DOCX → $DocxOutput" -ForegroundColor White }
    if ($XlsxBuilt) { Write-Host "  XLSX → $XlsxOutput" -ForegroundColor White }
} else {
    Write-Fail "Build failed — check errors above."
}
Write-Host "─────────────────────────────────────────" -ForegroundColor DarkGray

# Keep window open when double-clicked from Explorer
if ($Host.Name -eq 'ConsoleHost' -and -not $env:TERM_PROGRAM -and -not $env:CI) {
    Write-Host "`nPress any key to close..." -ForegroundColor DarkGray
    $null = $Host.UI.RawUI.ReadKey('NoEcho,IncludeKeyDown')
}
