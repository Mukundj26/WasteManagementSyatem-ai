Set-Location $PSScriptRoot
if (!(Test-Path .env)) {
  $bytes = New-Object byte[] 24
  $rng = [Security.Cryptography.RandomNumberGenerator]::Create()
  $rng.GetBytes($bytes)
  $rng.Dispose()
  $pwdHex = [BitConverter]::ToString($bytes).Replace('-', '')
  "DB_PASSWORD=$pwdHex" | Set-Content .env -Encoding ascii
}
docker compose up --build
