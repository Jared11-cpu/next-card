$ErrorActionPreference = "Stop"

$ProjectRoot = Split-Path -Parent $PSScriptRoot
Set-Location $ProjectRoot

$Pnpm = Join-Path $env:TEMP "next-card-tools\pnpm\pnpm.exe"
$PnpmZip = Join-Path $env:TEMP "next-card-tools\pnpm-win32-x64.zip"
$PnpmDir = Join-Path $env:TEMP "next-card-tools\pnpm"

if (-not (Test-Path $Pnpm)) {
  New-Item -ItemType Directory -Force -Path (Split-Path -Parent $PnpmZip) | Out-Null
  Invoke-WebRequest -Uri "https://github.com/pnpm/pnpm/releases/download/v11.1.2/pnpm-win32-x64.zip" -OutFile $PnpmZip
  if (Test-Path $PnpmDir) {
    Remove-Item -LiteralPath $PnpmDir -Recurse -Force
  }
  Expand-Archive -LiteralPath $PnpmZip -DestinationPath $PnpmDir
}

$BundledNode = Join-Path $env:USERPROFILE ".cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"
$BinNode = Join-Path $ProjectRoot "node_modules\.bin\node.exe"

if ((Test-Path $BundledNode) -and (Test-Path (Split-Path -Parent $BinNode))) {
  Copy-Item -LiteralPath $BundledNode -Destination $BinNode -Force
}

if (-not (Test-Path "node_modules")) {
  & $Pnpm install
}

if (Test-Path ".next") {
  Remove-Item -LiteralPath ".next" -Recurse -Force
}

& $Pnpm exec next dev -p 3000
