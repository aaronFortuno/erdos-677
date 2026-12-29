[CmdletBinding()]
param(
    [ValidateSet('Both','Product','Balanced')][string]$Case='Both',
    [ValidateSet('All','Modular','Prefixes','Active')][string]$Stage='All'
)
$ErrorActionPreference='Stop'
if ($Stage -in 'All','Active') {
    node (Join-Path $PSScriptRoot 'pair-lift.mjs') --coupled
    if ($LASTEXITCODE) {throw 'Active ranks failed'}
    if ($Stage -eq 'Active') {return}
}
[int[]]$basis = node (Join-Path $PSScriptRoot 'order-eleven.mjs') --basis
if ($LASTEXITCODE -ne 0 -or $basis.Length -ne 720) {throw 'Basis check failed'}
[string[]]$table = Get-Content -LiteralPath (Join-Path $PSScriptRoot 'coupled.tsv')
$files='Ninth.cs','JetLayers.cs','CoupledRank.cs','Coupled.cs'
$source='using System.Numerics;'+[Environment]::NewLine
$source+=($files | ForEach-Object {Get-Content -Raw -LiteralPath (Join-Path $PSScriptRoot $_)}) -join [Environment]::NewLine
$source+=[Environment]::NewLine+((Get-Content -Raw -LiteralPath (Join-Path $PSScriptRoot 'Layers.cs')) -replace '(?m)^using [^;]+;', '')
Add-Type -TypeDefinition $source -CompilerOptions '/unsafe','/optimize'
foreach ($sign in 1,-1) {
    if (($sign -eq 1 -and $Case -eq 'Balanced') -or ($sign -eq -1 -and $Case -eq 'Product')) { continue }
    [Ninth]::CheckCoupled($basis,$sign,$table,($Stage -ne 'Prefixes'),($Stage -ne 'Modular'))
    [GC]::Collect()
}
