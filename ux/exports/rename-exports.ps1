# Renames the pen.dev exports (written as <nodeId>.png) to <frame-id>.png.
# pen.dev's Export always names files after the node id, so this step gives them their manifest names.
# Run from anywhere:  powershell -ExecutionPolicy Bypass -File ux\exports\rename-exports.ps1
$dir = Split-Path -Parent $MyInvocation.MyCommand.Path
$map = [ordered]@{
  "AyJmg"  = "F-01"; "b2S5ys" = "F-02"; "XK0qQ"  = "F-03"; "ue1qc"  = "F-04"
  "O9XwJT" = "F-05"; "uQB6y"  = "F-06"; "eaRiB"  = "F-07"; "c7DkdU" = "F-08"
  "vkJKp"  = "F-09"; "SAlcN"  = "F-10"; "mOh2l"  = "F-11"; "JxZM9"  = "F-12"
  "FXOmb"  = "S-01-as-is"; "o95QpA" = "S-01-default"; "kqNgP" = "S-01-night"
  "AQfY3"  = "S-01-copied"; "QVXLe" = "S-01-keyboard-focus"
  "SUEMw"  = "S-02-default"; "m3uHz" = "S-02-menu-open"
  "H1qlly" = "S-03-as-is"; "X6YbL" = "S-03-default"
  "SZ9cx"  = "S-04-as-is"; "KL8m9" = "S-04-default"
  "CACTK"  = "S-05-as-is"; "lqzdx" = "S-05-default"
  "tZ7eA"  = "S-06-as-is"; "HPR00" = "S-06-default"
  "zU9Do"  = "S-07-as-is"; "y9H7J" = "S-07-default"
  "h9lpM5" = "S-08-home"; "j31rt5" = "S-08-glossary"; "r13Gi" = "S-08-privacy"; "qk1ty" = "S-08-terms"
  "NEjln"  = "components"; "pKNVA" = "components-v2"
}
foreach ($id in $map.Keys) {
  $src = Join-Path $dir "$id.png"
  $dst = Join-Path $dir ($map[$id] + ".png")
  if (Test-Path -LiteralPath $src -PathType Leaf) {
    if (Test-Path -LiteralPath $dst) { Remove-Item -LiteralPath $dst -Recurse -Force }
    Move-Item -LiteralPath $src -Destination $dst
  }
}
Write-Output "Done. Files:"; Get-ChildItem -LiteralPath $dir -Filter *.png | Select-Object -ExpandProperty Name
