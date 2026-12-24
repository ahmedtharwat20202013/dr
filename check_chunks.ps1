# Verify: built JS references resolve to files present in root assets/ and dist/assets/
$js = Get-ChildItem -Path .\assets -Filter *.js -File | ForEach-Object { Get-Content $_.FullName -Raw }
$allJs = $js -join "`n"
$refs = [regex]::Matches($allJs, '["'`]([A-Za-z0-9_\-]+\.(?:js|css))["`']') | ForEach-Object { $_.Groups[1].Value } | Sort-Object -Unique
$missing = @()
foreach ($r in $refs) {
  if (-not (Test-Path (Join-Path .\assets $r)) -and -not (Test-Path (Join-Path .\dist\assets $r))) { $missing += $r }
}
"JS chunk refs: $($refs.Count)"
"Missing chunk files: $($missing.Count)"
$missing | ForEach-Object { "  MISSING $_" }

# Check root assets vs dist/assets sync
Write-Host "`n--- root assets vs dist/assets ---"
$root = Get-ChildItem .\assets -File | Select-Object -ExpandProperty Name
$dist = Get-ChildItem .\dist\assets -File | Select-Object -ExpandProperty Name
"Only in root:" ; $root | Where-Object { $dist -notcontains $_ }
"Only in dist:" ; $dist | Where-Object { $root -notcontains $_ }