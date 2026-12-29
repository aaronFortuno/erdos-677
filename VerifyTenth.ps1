[CmdletBinding()]
param(
    [ValidateSet('Both','Product','Balanced')][string]$Case='Both',
    [ValidateRange(1,16)][int]$Threads=5,
    [ValidateSet('Basis','Split','Full')][string]$Stage='Full',
    [switch]$Scalar
)
$ErrorActionPreference='Stop'
$source=Get-Content -LiteralPath (Join-Path $PSScriptRoot 'Ninth.cs') -Raw
$source+=[Environment]::NewLine+(Get-Content -LiteralPath (Join-Path $PSScriptRoot 'TenthRank.cs') -Raw)
Add-Type -TypeDefinition $source -CompilerOptions '/unsafe','/optimize'
foreach ($sign in 1,-1) {
    if (($sign -eq 1 -and $Case -eq 'Balanced') -or ($sign -eq -1 -and $Case -eq 'Product')) { continue }
    $data=& node (Join-Path $PSScriptRoot 'tenth-family.mjs') --emit $sign
    if ($LASTEXITCODE) {throw 'Family construction failed'}
    [Ninth]::CheckFamily([string[]]$data,$sign,$Threads,$Scalar.IsPresent,$Stage)
    [GC]::Collect()
}
