@echo off
echo [1/4] Installing dependencies...
call npm install > build_log.txt 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo NPM Install Failed. Check build_log.txt
    exit /b %ERRORLEVEL%
)

echo [2/4] Building project...
call npm run build >> build_log.txt 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo Build Failed. Check build_log.txt
    exit /b %ERRORLEVEL%
)

echo [3/4] Creating remote directory...
ssh -i leaders_ssh_key.pem -o StrictHostKeyChecking=no bitnami@15.165.119.120 "mkdir -p /home/bitnami/leaders"
if %ERRORLEVEL% NEQ 0 (
    echo SSH Connection Failed.
    echo Please check your AWS Security Group for Port 22.
    exit /b %ERRORLEVEL%
)

echo [4/4] Uploading files...
scp -i leaders_ssh_key.pem -o StrictHostKeyChecking=no -r dist server.js package.json setup_remote.sh bitnami@15.165.119.120:/home/bitnami/leaders
if %ERRORLEVEL% NEQ 0 (
    echo Upload Failed.
    exit /b %ERRORLEVEL%
)

echo Deployment Files Uploaded Successfully.
pause
