$paths = @()
Get-ChildItem -Path .\src -Recurse -File | Where-Object { $_.Name -match '\.(tsx|ts|css)$' } | ForEach-Object {
  $txt = Get-Content $_.FullName -Raw
  [regex]::Matches($txt, "'/(images|kids|favicon|api)[^']*'") | ForEach-Object { $paths += $_.Value.Trim("'") }
}
$paths = $paths | Sort-Object -Unique
$missing = @()
foreach ($p in $paths) {
  $rel = $p.TrimStart('/')
  $ok = (Test-Path (Join-Path (Get-Location) $rel)) -or (Test-Path (Join-Path .\public $rel))
  if (-not $ok) { $missing += $p }
}
"Total referenced: $($paths.Count)"
"Missing count: $($missing.Count)"
$missing | ForEach-Object { "  MISSING $_" }