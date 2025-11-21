$ErrorActionPreference = 'Stop'
$ShadowRoot = "C:\work\chaointertidal"
$RepoBackend = Split-Path -Parent $PSScriptRoot
$ShadowBackend = "$ShadowRoot\backend"

Write-Host "Syncing to $ShadowBackend..." -ForegroundColor Cyan
New-Item -ItemType Directory -Path $ShadowBackend -Force | Out-Null
robocopy "$RepoBackend" "$ShadowBackend" /E /PURGE /XD out .git .vs CMakeFiles /XF CMakeCache.txt /R:1 /W:1 /NFL /NDL /NP
if ($LASTEXITCODE -ge 8) { throw "Robocopy failed" }

Set-Location "$ShadowBackend"
$BuildDir = "out/build/release"
if (Test-Path $BuildDir) { Remove-Item -Recurse -Force $BuildDir }

Write-Host "Configuring..." -ForegroundColor Cyan
& "C:\Program Files\Microsoft Visual Studio\2022\Community\Common7\IDE\CommonExtensions\Microsoft\CMake\CMake\bin\cmake.exe" -S . -B "$BuildDir" -G "Visual Studio 17 2022" -A x64 -DCMAKE_TOOLCHAIN_FILE="C:/vcpkg/vcpkg/scripts/buildsystems/vcpkg.cmake" -DVCPKG_TARGET_TRIPLET=x64-windows -DDrogon_DIR="C:/vcpkg/vcpkg/installed/x64-windows/share/drogon"
if ($LASTEXITCODE -ne 0) { throw "Configure failed" }

Write-Host "Building..." -ForegroundColor Cyan
& "C:\Program Files\Microsoft Visual Studio\2022\Community\Common7\IDE\CommonExtensions\Microsoft\CMake\CMake\bin\cmake.exe" --build "$BuildDir" --config Release
if ($LASTEXITCODE -ne 0) { throw "Build failed" }

Write-Host "Copying artifacts..." -ForegroundColor Cyan
$SrcBin = "$BuildDir\bin\Release"
$DstBin = "$RepoBackend\out\bin"
New-Item -ItemType Directory -Path $DstBin -Force | Out-Null
Copy-Item "$SrcBin\chaointertidal.exe" "$DstBin\chaointertidal.exe" -Force
Get-ChildItem "$SrcBin\*.dll" | Copy-Item -Destination $DstBin -Force

Write-Host "Done." -ForegroundColor Green
