$bundle = Get-Content .\assets\index-CQ87dSMN.js -Raw
foreach ($s in @('من نحن', 'pt-0', 'aspect-video', 'clamp(450px')) {
  if ($bundle.Contains($s)) {
    Write-Host "FOUND: $s"
  } else {
    Write-Host "NOT FOUND: $s"
  }
}
