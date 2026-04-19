$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$logOut = Join-Path $root 'qa-backend.stdout.log'
$logErr = Join-Path $root 'qa-backend.stderr.log'
$port = Get-Random -Minimum 4100 -Maximum 4900
$baseUrl = "http://127.0.0.1:$port"
$server = $null

function Assert-True {
  param(
    [bool]$Condition,
    [string]$Message
  )

  if (-not $Condition) {
    throw $Message
  }
}

function Wait-ForServer {
  param([string]$Url)

  for ($attempt = 0; $attempt -lt 40; $attempt++) {
    try {
      Invoke-RestMethod -Uri "$Url/tasks" -Method Get | Out-Null
      return
    } catch {
      Start-Sleep -Milliseconds 250
    }
  }

  throw "Backend server did not become ready in time at $Url"
}

try {
  Set-Content -Path $logOut -Value ''
  Set-Content -Path $logErr -Value ''
  $previousPort = $env:PORT
  $env:PORT = "$port"
  $server = Start-Process -FilePath node -ArgumentList 'src/index.js' -WorkingDirectory $root -RedirectStandardOutput $logOut -RedirectStandardError $logErr -PassThru -WindowStyle Hidden
  if ($null -eq $previousPort) {
    Remove-Item Env:PORT -ErrorAction SilentlyContinue
  } else {
    $env:PORT = $previousPort
  }
  Wait-ForServer -Url $baseUrl

  node .\qa-api-tests.js $baseUrl
  Assert-True ($LASTEXITCODE -eq 0) 'Backend API QA script failed.'
} finally {
  if ($null -ne $server -and -not $server.HasExited) {
    Stop-Process -Id $server.Id -Force
  }
}
