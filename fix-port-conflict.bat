@echo off
REM Fix Port 5000 Conflict - Run as Administrator

echo.
echo ============================================
echo STEP 1: Checking Docker containers...
echo ============================================
docker ps -a

echo.
echo ============================================
echo STEP 2: Stopping all Docker containers...
echo ============================================
for /f "tokens=*" %%i in ('docker ps -q 2^>nul') do docker stop %%i

echo.
echo ============================================
echo STEP 3: Cleaning up stopped containers...
echo ============================================
docker container prune -f

echo.
echo ============================================
echo STEP 4: Killing any Node.js processes...
echo ============================================
taskkill /F /IM node.exe 2>nul || echo No Node processes found

echo.
echo ============================================
echo STEP 5: Checking if port 5000 is free...
echo ============================================
netstat -ano | findstr :5000 || echo Port 5000 is FREE

echo.
echo ============================================
echo STEP 6: Starting Docker Compose...
echo ============================================
echo.
cd /d "c:\Users\chnav\OneDrive\Desktop\TASK MANAGEMENT"
docker-compose up --build

pause
