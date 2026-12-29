[CmdletBinding()]
param(
    [ValidateSet('Both','Product','Balanced')][string]$Case='Both',
    [ValidateRange(1,16)][int]$Threads=7,
    [ValidateSet('Quotient','Full','Twelve')][string]$Stage='Quotient'
)
$ErrorActionPreference='Stop'
[int[]]$basis = node (Join-Path $PSScriptRoot 'order-eleven.mjs') --basis
if ($LASTEXITCODE -ne 0 -or $basis.Length -ne 720) {throw 'Basis check failed'}
if ($Stage -eq 'Twelve') {
    foreach ($test in 'formal-jets.mjs','pair-lift.mjs') {
        node (Join-Path $PSScriptRoot $test)
        if ($LASTEXITCODE) {throw "Failed $test"}
    }
}
$files='Ninth.cs','TenthRank.cs','JetLayers.cs','JetTarget.cs','PackedRank.cs','Twelfth.cs'
$source=($files | ForEach-Object {Get-Content -Raw -LiteralPath (Join-Path $PSScriptRoot $_)}) -join [Environment]::NewLine
Add-Type -TypeDefinition $source -CompilerOptions '/unsafe','/optimize'
foreach ($sign in 1,-1) {
    if (($sign -eq 1 -and $Case -eq 'Balanced') -or ($sign -eq -1 -and $Case -eq 'Product')) { continue }
    if ($Stage -eq 'Twelve') { [Ninth]::Higher($basis,$sign) }
    else { [Ninth]::TestSplit($basis,$sign,($Stage -eq 'Full'),$Threads) }
    [GC]::Collect()
}
