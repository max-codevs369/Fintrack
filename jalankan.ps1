param([switch]$TanpaBuild)
$ErrorActionPreference = 'Stop'
$api = Join-Path $PSScriptRoot 'api'
$domain = 'shifty-carey-pentahydroxy.ngrok-free.dev'

if (-not $TanpaBuild) {
    Write-Host 'Membangun API...' -ForegroundColor Cyan
    pm2 stop FintrackAPI 2>$null | Out-Null
    Push-Location $api
    go build -ldflags='-s -w' -o fintrack-api.exe .
    Pop-Location
}

$list = pm2 jlist | Out-String
if ($list -match '"name":"FintrackAPI"') {
    pm2 restart FintrackAPI | Out-Null
} else {
    pm2 start (Join-Path $api 'fintrack-api.exe') --name FintrackAPI --cwd $api | Out-Null
}

if ($list -notmatch '"name":"ngrok-tunnel"') {
    pm2 start cmd --name ngrok-tunnel -- /c "ngrok http --domain=$domain 8080" | Out-Null
} else {
    pm2 restart ngrok-tunnel | Out-Null
}
pm2 save | Out-Null

Start-Sleep -Seconds 4
try {
    $r = Invoke-RestMethod "https://$domain/ping" -Headers @{ 'ngrok-skip-browser-warning' = '1' }
    Write-Host "API online: https://$domain ($($r.status))" -ForegroundColor Green
} catch {
    Write-Host 'API lokal jalan, tapi tunnel ngrok belum bisa diakses. Cek: pm2 logs ngrok-tunnel' -ForegroundColor Yellow
}
