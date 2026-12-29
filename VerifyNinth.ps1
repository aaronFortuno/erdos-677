[CmdletBinding()]
param(
    [ValidateSet('All','Product','Balanced','Field','Ten')][string]$Case='All',
    [ValidateRange(1,16)][int]$Threads=5,
    [switch]$Scalar
)
$ErrorActionPreference='Stop'
$source=Get-Content -LiteralPath (Join-Path $PSScriptRoot 'Ninth.cs') -Raw
Add-Type -TypeDefinition $source -CompilerOptions '/unsafe','/optimize'
if ($Case -in 'All','Field') { [Ninth]::Verify(0,$Threads,$Scalar.IsPresent) }
if ($Case -in 'All','Product') { [Ninth]::Verify(1,$Threads,$Scalar.IsPresent) }
[GC]::Collect()
if ($Case -in 'All','Balanced') { [Ninth]::Verify(-1,$Threads,$Scalar.IsPresent) }
[GC]::Collect()
if ($Case -in 'All','Ten') { [Ninth]::Verify(10,$Threads,$Scalar.IsPresent) }
