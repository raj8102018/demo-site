# Set backend host to your machine's IP address
$env:BACKEND_HOST = "192.168.31.42"
$env:NEXT_PUBLIC_API_URL = "http://192.168.31.42:8000/api/v1"

Write-Host "🌐 Starting frontend for network access..." -ForegroundColor Green
Write-Host "📡 Backend will be accessible at: http://192.168.31.42:8000" -ForegroundColor Cyan
Write-Host "🔗 Frontend will be accessible at: http://192.168.31.42:3000" -ForegroundColor Cyan
Write-Host ""

# Start the development server
npm run dev



