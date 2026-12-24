$files = Get-ChildItem -Path .\assets -Filter *.js -File
$allJs = ($files | ForEach-Object { Get-Content $_.FullName -Raw }) -join "`n"
$pattern = '[A-Za-z0-9_-]+\.(?:js|css)'
$refs = [regex]::Matches($allJs, $pattern) | ForEach-Object { $_.Value } | Sort-Object -Unique
$missing = @()
foreach ($r in $refs) {
  if (-not (Test-Path (Join-Path .\assets $r)) -and -not (Test-Path (Join-Path .\dist\assets $r))) { $missing += $r }
}
"JS chunk refs: $($refs.Count)"
"Missing chunk files: $($missing.Count)"
$missing | ForEach-Object { "  MISSING $_" }

Write-Host ""
Write-Host "--- root assets vs dist/assets ---"
$root = Get-ChildItem .\assets -File | Select-Object -ExpandProperty Name
$dist = Get-ChildItem .\dist\assets -File | Select-Object -ExpandProperty Name
Write-Host "Only in root:"
$root | Where-Object { $dist -notcontains $_ }
Write-Host "Only in dist:"
$dist | Where-Object { $root -notcontains $_ }