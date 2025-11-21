$ErrorActionPreference = "Stop"

function Find-MySql {
    $paths = @(
        "E:\软件工程作业\第5次作业\New Folder\bin\mysql.exe",
        "C:\Program Files\MariaDB 12.0\bin\mysql.exe",
        "C:\Program Files\MariaDB 11.4\bin\mysql.exe",
        "C:\Program Files\MariaDB 10.11\bin\mysql.exe",
        "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe"
    )
    
    foreach ($p in $paths) {
        if (Test-Path $p) { return $p }
    }
    
    if (Get-Command mysql -ErrorAction SilentlyContinue) { return "mysql" }
    
    return $null
}

$mysql = Find-MySql

if (-not $mysql) {
    Write-Error "Could not find mysql.exe. Please ensure MariaDB is installed and added to PATH, or installed in default location."
}

Write-Host "Found mysql at: $mysql"

# Create Database
Write-Host "Creating database 'chaointertidal'..."
& $mysql -u root -p114514 -e "CREATE DATABASE IF NOT EXISTS chaointertidal;"

# Import Schema
$schemaPath = Join-Path $PSScriptRoot "..\db\schema.sql"
if (-not (Test-Path $schemaPath)) {
    Write-Error "Schema file not found at $schemaPath"
}

Write-Host "Importing schema from $schemaPath..."
Get-Content $schemaPath | & $mysql -u root -p114514 chaointertidal

Write-Host "Database initialization complete!"
