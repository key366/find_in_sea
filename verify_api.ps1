$exePath = ".\chaointertidal.exe"
$workDir = "e:\软件工程作业\第5次作业\backend\out\build\windows-vs-debug\bin\Debug"

Set-Location -Path $workDir
Write-Host "Current Directory: $(Get-Location)"

Write-Host "Starting server..."
$process = Start-Process -FilePath $exePath -PassThru -NoNewWindow

Write-Host "Waiting for server to initialize (5s)..."
Start-Sleep -Seconds 5

try {
    Write-Host "Testing GET /api/bio ..."
    $response = Invoke-RestMethod -Uri "http://localhost:8080/api/bio" -Method Get
    Write-Host "Response received:"
    Write-Host ($response | ConvertTo-Json -Depth 5)
    
    Write-Host "Testing GET /api/bio/search?q=test ..."
    $searchResponse = Invoke-RestMethod -Uri "http://localhost:8080/api/bio/search?q=test" -Method Get
    Write-Host "Search Response received:"
    Write-Host ($searchResponse | ConvertTo-Json -Depth 5)

} catch {
    Write-Error "API Request Failed: $_"
} finally {
    Write-Host "Stopping server..."
    if ($process) {
        Stop-Process -Id $process.Id -Force
        Write-Host "Server stopped."
    } else {
        Write-Host "Server process was not started."
    }
}
