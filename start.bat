@echo off
echo ========================================
echo   MERN E-Commerce Platform Launcher
echo ========================================
echo.

echo Checking MongoDB service...
sc query MongoDB | find "RUNNING" >nul
if errorlevel 1 (
    echo MongoDB is not running. Starting MongoDB...
    net start MongoDB
) else (
    echo MongoDB is already running.
)

echo.
echo Starting Backend Server...
start "Backend Server" cmd /k "node backend/server.js"

echo.
echo Waiting 3 seconds for backend to initialize...
timeout /t 3 /nobreak >nul

echo.
echo Starting Frontend Server...
start "Frontend Server" cmd /k "cd frontend && npm start"

echo.
echo ========================================
echo   Servers are starting!
echo ========================================
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Press any key to exit this window...
pause >nul
