# Add Node.js to PATH
$env:Path = "C:\Program Files\nodejs;" + $env:Path

Write-Host "Starting Backend Server..."
Start-Process -FilePath "powershell" -ArgumentList "-NoExit", "-Command", "cd backend; npm run dev"

Write-Host "Starting Frontend Server..."
Start-Process -FilePath "powershell" -ArgumentList "-NoExit", "-Command", "cd frontend; npm run dev"

Write-Host "Servers are starting..."
Write-Host "Backend will be at: http://localhost:3001"
Write-Host "Frontend will be at: http://localhost:3000"
