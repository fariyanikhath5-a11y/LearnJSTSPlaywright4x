param(
    [Parameter(Mandatory = $true)]
    [string]$FilePath
)

$compilerOutput = & tsc --noEmit --ignoreConfig --target es2022 --moduleDetection force --types node --skipLibCheck $FilePath 2>&1
$compilerExitCode = $LASTEXITCODE

if ($compilerOutput) {
    $compilerOutput | ForEach-Object { Write-Output $_ }
}

if ($compilerExitCode -ne 0) {
    exit $compilerExitCode
}

& node --experimental-transform-types --disable-warning=ExperimentalWarning $FilePath
exit $LASTEXITCODE
