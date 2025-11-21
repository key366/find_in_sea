cmake_minimum_required(VERSION 3.16)
project(chaointertidal CXX)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

# Ensure MSVC treats source files as UTF-8 to support non-ASCII literals
if (MSVC)
    add_compile_options(/utf-8)
    add_compile_options(/W3)
endif()

# Ask vcpkg to deploy dependent DLLs next to the executable for easy run
set(VCPKG_APPLOCAL_DEPS ON)

# Helpful output directories
set(CMAKE_RUNTIME_OUTPUT_DIRECTORY ${CMAKE_BINARY_DIR}/bin)

# Try to locate Drogon via config. Users often install via vcpkg. Allow explicit Drogon_DIR or fallbacks.
find_package(Drogon CONFIG REQUIRED)

# Explicitly link libmariadb to ensure the driver is loaded on Windows
find_package(unofficial-libmariadb CONFIG REQUIRED)

# nlohmann_json (header-only). Optional find for clarity; ignore if not found.
find_package(nlohmann_json CONFIG QUIET)
if (nlohmann_json_FOUND)
    message(STATUS "nlohmann_json located")
endif()



add_executable(${PROJECT_NAME}
    src/main.cc
    src/controllers/BioController.cc
    src/controllers/RecognizeController.cc
    src/controllers/QRController.cc
    src/controllers/AuthController.cc
    src/controllers/UserController.cc
    src/controllers/AdminController.cc
    src/controllers/OfflineController.cc
    src/repo/impl/MySqlBioRepository.cc
    src/repo/impl/MySqlFavoriteRepository.cc
    src/repo/impl/MySqlUserRepository.cc
    src/repo/impl/MySqlFeedbackRepository.cc
    src/repo/impl/MySqlAdminAuditRepository.cc
)

target_include_directories(${PROJECT_NAME} PRIVATE src)

target_link_libraries(${PROJECT_NAME} PRIVATE Drogon::Drogon unofficial::libmariadb)
if (nlohmann_json_FOUND)
    target_link_libraries(${PROJECT_NAME} PRIVATE nlohmann_json::nlohmann_json)
endif()

# Optionally enable tests later
option(CHAOINTERTIDAL_BUILD_TESTS "Build unit tests" OFF)
if (CHAOINTERTIDAL_BUILD_TESTS)
    enable_testing()
    # Placeholder for future tests
endif()
