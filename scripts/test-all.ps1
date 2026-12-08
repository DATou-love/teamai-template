param(
    [string]$BaseUrl
)

$ErrorActionPreference = 'Stop'

if ($BaseUrl) {
    $env:TEST_BASE_URL = $BaseUrl
}

if (-not (Test-Path 'node_modules')) {
    throw '根目录依赖尚未安装，请先执行 npm install。'
}

& npm test
exit $LASTEXITCODE
