@echo off
REM === Build script for chaointertidal backend (Windows x64, VS2022 + vcpkg) ===
REM This script ensures the correct Visual Studio environment, then configures & builds.

setlocal ENABLEDELAYEDEXPANSION

REM 1. Load VS 2022 x64 toolchain environment (adjust path if Community not installed)
call "C:\Program Files\Microsoft Visual Studio\2022\Community\VC\Auxiliary\Build\vcvars64.bat" || (
  echo [ERROR] Failed to call vcvars64.bat. Check VS 2022 with C++ workload is installed.& goto :end
)

REM 2. Define vcpkg toolchain file (adjust if your vcpkg root differs)
set VCPKG_TOOLCHAIN=C:\vcpkg\vcpkg\scripts\buildsystems\vcpkg.cmake
if not exist "%VCPKG_TOOLCHAIN%" (
  echo [ERROR] vcpkg toolchain file not found at %VCPKG_TOOLCHAIN% & goto :end
)

REM 3. Move to backend directory (this script is placed in backend/)
pushd %~dp0

REM 4. Choose generator (Visual Studio by default). For faster single-config builds, uncomment Ninja section if ninja available.
set GENERATOR=Visual Studio 17 2022
set ARCH_OPTS=-A x64

REM 5. Configure build directory
set BUILD_DIR=build
if not exist "%BUILD_DIR%" mkdir "%BUILD_DIR%"

echo [INFO] Configuring with CMake generator: %GENERATOR%
cmake -S . -B "%BUILD_DIR%" -G "%GENERATOR%" %ARCH_OPTS% -DCMAKE_TOOLCHAIN_FILE="%VCPKG_TOOLCHAIN%" || (
  echo [WARN] Visual Studio generator failed. Trying Ninja fallback...
  REM Try to locate ninja from PATH first
  where ninja >NUL 2>&1
  if errorlevel 1 (
    REM Try to use vcpkg-downloaded ninja
    set "NINJA_EXE=C:\vcpkg\vcpkg\downloads\tools\ninja\1.11.1-windows\ninja.exe"
    if not exist "!NINJA_EXE!" (
      for /R "C:\vcpkg\vcpkg\downloads\tools\ninja" %%F in (ninja.exe) do (
        if not defined NINJA_EXE set "NINJA_EXE=%%F"
      )
    )
    if exist "!NINJA_EXE!" (
      echo [INFO] Using ninja at: !NINJA_EXE!
      set "GENERATOR_NINJA_OPTS=-G Ninja -DCMAKE_MAKE_PROGRAM=!NINJA_EXE!"
    ) else (
      echo [ERROR] ninja.exe not found. Please install Ninja or ensure it is available via vcpkg.
      goto :cmake_fail
    )
  ) else (
    set "GENERATOR_NINJA_OPTS=-G Ninja"
  )
  set "BUILD_DIR_NINJA=build_ninja"
  if not exist "!BUILD_DIR_NINJA!" mkdir "!BUILD_DIR_NINJA!"
  echo [INFO] Configuring Ninja build directory: !BUILD_DIR_NINJA!
  cmake -S . -B "!BUILD_DIR_NINJA!" !GENERATOR_NINJA_OPTS! -DCMAKE_TOOLCHAIN_FILE="%VCPKG_TOOLCHAIN%" || goto :cmake_fail
  REM Overwrite BUILD_DIR to ninja build directory for subsequent steps
  set "BUILD_DIR=!BUILD_DIR_NINJA!"
)

REM 6. Build (Release config for multi-config generators)
echo [INFO] Building...
cmake --build "%BUILD_DIR%" --config Release -- /m || goto :build_fail

REM 7. Locate resulting executable
set EXE_PATH=%BUILD_DIR%\Release\chaointertidal.exe
if exist "%EXE_PATH%" (
  echo [SUCCESS] Build finished: %EXE_PATH%
  echo [RUN] To run: "%EXE_PATH%"
) else (
  REM Ninja (single-config) case
  set EXE_PATH=%BUILD_DIR%\chaointertidal.exe
  if exist "%EXE_PATH%" (
    echo [SUCCESS] Build finished: %EXE_PATH%
    echo [RUN] To run: "%EXE_PATH%"
  ) else (
    echo [ERROR] Executable not found after build.
  )
)

popd
goto :end

:cmake_fail
echo [ERROR] CMake configuration failed. Check output above.
popd
goto :end

:build_fail
echo [ERROR] Build failed. Review compiler errors above.
popd

:end
endlocal
