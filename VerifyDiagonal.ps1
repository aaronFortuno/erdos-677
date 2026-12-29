# Run in a fresh PowerShell 7.6 process. No downloads or build files.
[CmdletBinding()]
param(
    [switch]$SecondPrime,
    [switch]$Scalar
)

$ErrorActionPreference = 'Stop'
$source = Get-Content -LiteralPath (Join-Path $PSScriptRoot 'DiagonalRank.cs') -Raw
if ($SecondPrime) {
    $source = $source.Replace('const int P=43;', 'const int P=101;')
    $source = $source.Replace('const int K=384;', 'const int K=256;')
}
$expectedPrime = if ($SecondPrime) { 101 } else { 43 }
$expectedWidth = if ($SecondPrime) { 256 } else { 384 }
if (-not ($source.Contains("const int P=$expectedPrime;") -and $source.Contains("const int K=$expectedWidth;"))) {
    throw 'Unexpected field or panel width in DiagonalRank.cs.'
}
Add-Type -TypeDefinition $source -CompilerOptions '/unsafe', '/optimize'
if (-not [DiagonalRank]::Run(12,11,12,450,$Scalar.IsPresent)) {
    throw 'The requested modular rank was not established.'
}
