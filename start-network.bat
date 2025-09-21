@echo off
set BACKEND_HOST=192.168.31.42
set NEXT_PUBLIC_API_URL=http://192.168.31.42:8000/api/v1

echo 🌐 Starting frontend for network access...
echo 📡 Backend will be accessible at: http://192.168.31.42:8000
echo 🔗 Frontend will be accessible at: http://192.168.31.42:3000
echo.

npm run dev



