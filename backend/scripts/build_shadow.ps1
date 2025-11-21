param(
    [string]$ShadowRoot = "C:\\work\\chaointertidal"
)

$ErrorActionPreference = 'Stop'

Function Write-Info($msg) { Write-Host "[INFO] $msg" -ForegroundColor Cyan }
Function Write-Err($msg) { Write-Host "[ERROR] $msg" -ForegroundColor Red }

function Resolve-CMakeExe {
    # Prefer cmake.exe on PATH if it's a real executable, not a stray file like C:\Windows\System32\cmake
    try {
        $cmd = Get-Command cmake.exe -ErrorAction Stop
        if ($cmd.CommandType -eq 'Application' -and ($cmd.Source -like '*.exe')) {
            if ($cmd.Source -ieq 'C:\Windows\System32\cmake') {
                # Bad shadow file; ignore
            } else {
                return $cmd.Source
            }
        }
    } catch {}

    $candidates = @(
        "$env:ProgramFiles\CMake\bin\cmake.exe",
        "C:\\Program Files\\CMake\\bin\\cmake.exe",
        "C:\\Program Files\\Microsoft Visual Studio\\2022\\Community\\Common7\\IDE\\CommonExtensions\\Microsoft\\CMake\\CMake\\bin\\cmake.exe",
        "C:\\Program Files\\Microsoft Visual Studio\\2022\\BuildTools\\Common7\\IDE\\CommonExtensions\\Microsoft\\CMake\\CMake\\bin\\cmake.exe"
    )
    foreach ($p in $candidates) { if (Test-Path $p) { return $p } }
    throw "找不到可用的 cmake.exe，请安装 CMake 或从 VS 安装 CMake 组件，并确保它在 PATH 中。"
}

<#
 Resolve paths
 $PSScriptRoot points to ...\backend\scripts
 Backend dir is its parent.
#>
$ScriptDir = $PSScriptRoot
$RepoBackend = Split-Path -Parent $ScriptDir
$ShadowBackend = Join-Path $ShadowRoot "backend"

Write-Info "Repo backend: $RepoBackend"
Write-Info "Shadow backend: $ShadowBackend"

# Validate ShadowRoot arg (avoid accidental "\D:..." when escaping quotes)
if (-not (Split-Path -IsAbsolute $ShadowRoot)) {
    Write-Err "ShadowRoot 必须是绝对路径，例如: -ShadowRoot 'D:\\shadow\\chaointertidal'"
    exit 1
}

# Prepare shadow directories
New-Item -ItemType Directory -Path $ShadowBackend -Force | Out-Null

# Mirror backend to shadow (exclude build outputs)
$robolog = Join-Path $env:TEMP "robocopy_backend_shadow.log"
$excludeDirs = @("out", ".git", ".vs", "CMakeFiles")
$excludeFiles = @("CMakeCache.txt")

$xd = @()
foreach ($d in $excludeDirs) { $xd += @('/XD', $d) }
$xf = @()
foreach ($f in $excludeFiles) { $xf += @('/XF', $f) }

Write-Info "Syncing sources to shadow directory..."
# /E to copy subdirs incl. empty, /PURGE to delete files not in source
# Avoid /MIR to be a bit safer
$rc = & robocopy "$RepoBackend" "$ShadowBackend" /E /PURGE @xd @xf /R:1 /W:1 /NFL /NDL /NP /LOG:$robolog
$exitCode = $LASTEXITCODE
if ($exitCode -ge 8) { Write-Err "robocopy failed with exit code $exitCode"; Get-Content $robolog -Tail 50; exit $exitCode }

# Configure and build in shadow
Push-Location $ShadowBackend
try {
    $CMake = Resolve-CMakeExe
    # Clean previous CMake build dir to avoid stale cache issues
    $BuildDir = Join-Path $ShadowBackend "out/build/windows-vs-release"
    if (Test-Path $BuildDir) { Write-Info "Removing old build dir: $BuildDir"; Remove-Item -Recurse -Force $BuildDir }
    Write-Info "Configuring (VS Release preset) in shadow..."
    & $CMake --preset windows-vs-release
    if ($LASTEXITCODE -ne 0) {
        Write-Err "cmake preset configure failed ($LASTEXITCODE), trying explicit VS generator..."
        & $CMake -S . -B "$BuildDir" -G "Visual Studio 17 2022" -A x64 -DCMAKE_TOOLCHAIN_FILE="C:/vcpkg/vcpkg/scripts/buildsystems/vcpkg.cmake" -DVCPKG_TARGET_TRIPLET=x64-windows -DDrogon_DIR="C:/vcpkg/vcpkg/installed/x64-windows/share/drogon" -DCMAKE_EXPORT_COMPILE_COMMANDS=ON
        if ($LASTEXITCODE -ne 0) {
            Write-Err "cmake explicit VS configure failed ($LASTEXITCODE), trying Ninja..."
            # try locate ninja in vcpkg downloads
            $ninja = $null
            try {
                $ninja = (Get-ChildItem -Path "C:/vcpkg/vcpkg/downloads/tools" -Recurse -Filter ninja.exe -ErrorAction Stop | Select-Object -First 1).FullName
            } catch {}
            if (-not $ninja) { Write-Err "ninja.exe not found under vcpkg downloads"; throw "configure" }
            & $CMake -S . -B "$BuildDir" -G Ninja -DCMAKE_MAKE_PROGRAM="$ninja" -DCMAKE_TOOLCHAIN_FILE="C:/vcpkg/vcpkg/scripts/buildsystems/vcpkg.cmake" -DVCPKG_TARGET_TRIPLET=x64-windows -DDrogon_DIR="C:/vcpkg/vcpkg/installed/x64-windows/share/drogon" -DCMAKE_EXPORT_COMPILE_COMMANDS=ON
            if ($LASTEXITCODE -ne 0) {
                Write-Err "cmake explicit Ninja configure failed ($LASTEXITCODE)"
                $log1 = Join-Path $BuildDir "CMakeFiles/CMakeOutput.log"
                $log2 = Join-Path $BuildDir "CMakeFiles/CMakeError.log"
                if (Test-Path $log1) { Write-Host "--- CMakeOutput.log (tail) ---" -ForegroundColor DarkYellow; Get-Content $log1 -Tail 120 }
                if (Test-Path $log2) { Write-Host "--- CMakeError.log (tail) ---" -ForegroundColor DarkYellow; Get-Content $log2 -Tail 120 }
                throw "configure"
            }
        }
    }

    Write-Info "Building (vs-release) in shadow..."
    # Prefer building via build preset if VS configured; else fallback to direct cmake --build on $BuildDir
    & $CMake --build --preset vs-release --config Release
    if ($LASTEXITCODE -ne 0) {
        if (Test-Path $BuildDir) {
            Write-Err "build preset failed ($LASTEXITCODE), trying direct build on $BuildDir"
            & $CMake --build "$BuildDir" --config Release
            if ($LASTEXITCODE -ne 0) { Write-Err "cmake direct build failed ($LASTEXITCODE)"; throw "build" }
        } else {
            Write-Err "cmake build failed ($LASTEXITCODE) and no build dir present"
            throw "build"
        }
    }
}
finally {
    Pop-Location
}

# Copy built binary back
# Detect actual build config dir (prefer Release if exists)
$ConfigDir = Join-Path $ShadowBackend "out\build\windows-vs-release"
if (Test-Path (Join-Path $ConfigDir "bin\Release")) { $ConfigDir = Join-Path $ConfigDir "bin\Release" }
elseif (Test-Path (Join-Path $ConfigDir "bin\Debug")) { $ConfigDir = Join-Path $ConfigDir "bin\Debug" }
else { $ConfigDir = Join-Path $ConfigDir "bin" }

$BuiltExe = Join-Path $ConfigDir "chaointertidal.exe"
$OutBin = Join-Path $RepoBackend "out\bin"
New-Item -ItemType Directory -Path $OutBin -Force | Out-Null
if (Test-Path $BuiltExe) {
    # Copy exe
    Copy-Item $BuiltExe (Join-Path $OutBin "chaointertidal.exe") -Force
    # Copy dependent DLLs (vcpkg & msvc) from the same config directory
    Get-ChildItem -Path (Split-Path $BuiltExe) -Filter *.dll -ErrorAction SilentlyContinue | ForEach-Object {
        Copy-Item $_.FullName $OutBin -Force
    }
    Write-Info "Build succeeded. Copied exe and DLLs to: $(Join-Path $OutBin ' (count=' + (Get-ChildItem $OutBin -Filter *.dll | Measure-Object).Count + ')')"
} else {
    Write-Err "Executable not found. Checked: $BuiltExe"
    Get-ChildItem -Recurse -Filter chaointertidal.exe (Join-Path $ShadowBackend "out\build\windows-vs-release") -ErrorAction SilentlyContinue | Select-Object FullName | Format-Table -AutoSize
}

Write-Info "(Optional) You can now run with vcpkg bin on PATH:"
Write-Host "    `$env:PATH += ';C:\vcpkg\vcpkg\installed\x64-windows\bin'; .\out\bin\chaointertidal.exe" -ForegroundColor Yellow
