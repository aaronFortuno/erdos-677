[CmdletBinding()]
param(
    [ValidateSet('Both','Product','Balanced')][string]$Case='Both',
    [ValidateRange(1,16)][int]$Threads=7,
    [ValidateSet('Quotient','Full','Twelve','Dual','Ceilings','Relaxed','Nineteen','Boundary')][string]$Stage='Quotient',
    [string]$SaveDual='',
    [string]$ReadDual=''
)
$ErrorActionPreference='Stop'
if ($SaveDual -and ($Stage -ne 'Full' -or $Case -eq 'Both')) {throw 'Use -SaveDual with Full and a single case'}
if ($Stage -eq 'Dual' -and (!$ReadDual -or $Case -eq 'Both')) {throw 'Use Dual with -ReadDual and a single case'}
if ($ReadDual -and $Stage -ne 'Dual') {throw 'Use -ReadDual with the Dual stage'}
if ($ReadDual) { $ReadDual = (Resolve-Path -LiteralPath $ReadDual).ProviderPath }
if ($SaveDual) { $SaveDual = $ExecutionContext.SessionState.Path.GetUnresolvedProviderPathFromPSPath($SaveDual) }
[int[]]$basis = node (Join-Path $PSScriptRoot 'order-eleven.mjs') --basis
if ($LASTEXITCODE -ne 0 -or $basis.Length -ne 720) {throw 'Basis check failed'}
if ($Stage -eq 'Twelve') {
    foreach ($test in 'formal-jets.mjs','pair-lift.mjs') {
        node (Join-Path $PSScriptRoot $test)
        if ($LASTEXITCODE) {throw "Failed $test"}
    }
}
$files='Ninth.cs','TenthRank.cs','JetLayers.cs','JetTarget.cs','PackedRank.cs','Twelfth.cs','JetDual.cs','DualTransport.cs','DualPairs.cs','PairBounds.cs','RelaxedRank.cs','Boundary.cs'
$source=($files | ForEach-Object {Get-Content -Raw -LiteralPath (Join-Path $PSScriptRoot $_)}) -join [Environment]::NewLine
Add-Type -TypeDefinition $source -CompilerOptions '/unsafe','/optimize'
foreach ($sign in 1,-1) {
    if (($sign -eq 1 -and $Case -eq 'Balanced') -or ($sign -eq -1 -and $Case -eq 'Product')) { continue }
    if ($Stage -eq 'Twelve') { [Ninth]::Higher($basis,$sign) }
    elseif ($Stage -eq 'Boundary') { [Ninth]::CheckBoundary($sign,$Threads) }
    elseif ($Stage -eq 'Relaxed') { [Ninth]::CheckRelax($sign,12,18) }
    elseif ($Stage -eq 'Nineteen') { [Ninth]::CheckRelax($sign,19,19) }
    elseif ($Stage -eq 'Ceilings') { [Ninth]::CheckPairs($sign,$Threads) }
    elseif ($Stage -eq 'Dual') { [Ninth]::CheckDual($basis,$sign,$Threads,$ReadDual) }
    elseif ($SaveDual) { [Ninth]::TestSplit($basis,$sign,$true,$Threads,$SaveDual) }
    else { [Ninth]::TestSplit($basis,$sign,($Stage -eq 'Full'),$Threads) }
    [GC]::Collect()
}
