# Optional exploratory test. A failed panel is expected.
[CmdletBinding()]
param([switch]$Large)
$ErrorActionPreference = 'Stop'
$mode = if ($Large) { '--large' } else { '--small' }
$code = node (Join-Path $PSScriptRoot 'probe-chain.mjs') $mode
if ($LASTEXITCODE -ne 0) { throw 'Could not build the exploratory test.' }
Add-Type -TypeDefinition ($code -join "`n") -CompilerOptions '/unsafe', '/optimize'
if ($Large) {
    $ok = [DiagonalRank]::Run(12,11,12,450)
} else {
    $ok = [DiagonalRank]::Run(10,9,10,450)
}
if ($ok) { throw 'The previously deficient panel now passed. Investigate.' }
