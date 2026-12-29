param([ValidateSet('Both','Product','Balanced')][string]$Case='Both')
$ErrorActionPreference='Stop'
[int[]]$basis = node (Join-Path $PSScriptRoot 'order-eleven.mjs') --basis
if ($LASTEXITCODE -ne 0 -or $basis.Length -ne 720) {throw 'Basis check failed'}
$source=Get-Content -LiteralPath (Join-Path $PSScriptRoot 'Layers.cs') -Raw
Add-Type -TypeDefinition $source -CompilerOptions '/optimize'
if ($Case -ne 'Product') {[Layers]::Verify(-1,$basis)}
if ($Case -ne 'Balanced') {[Layers]::Verify(1,$basis)}
