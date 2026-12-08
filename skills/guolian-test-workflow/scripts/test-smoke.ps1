param(
    [string]$BaseUrl,
    [switch]$Headed
)

# 跨仓库验收测试脚本（随 guolian-test-workflow skill 分发）。
# 本脚本位于 .claude/skills/guolian-test-workflow/scripts/，测试工程就在 skill 目录自身。
$ErrorActionPreference = 'Stop'

$skillRoot = Split-Path -Parent $PSScriptRoot

if ($BaseUrl) {
    $env:TEST_BASE_URL = $BaseUrl
}

Push-Location $skillRoot
try {
    if (-not (Test-Path (Join-Path $skillRoot 'node_modules'))) {
        Write-Host 'skill 测试工程依赖尚未安装，先执行 npm install...'
        & npm install
        if ($LASTEXITCODE -ne 0) { throw 'npm install 失败。' }
        & npm run test:install-browser
        if ($LASTEXITCODE -ne 0) { throw 'Playwright 浏览器安装失败。' }
    }

    $arguments = @('run', 'test:smoke')
    if ($Headed) {
        $arguments += @('--', '--headed')
    }

    & npm @arguments
    exit $LASTEXITCODE
}
finally {
    Pop-Location
}
