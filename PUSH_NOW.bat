@echo off
REM Foodify - Quick GitHub Push Batch Script
REM Run this file to push your code to GitHub

color 0B
echo.
echo ======================================================
echo    FOODIFY - GITHUB PUSH HELPER
echo ======================================================
echo.

cd /d c:\Users\praty\online-food-ordering-system

if not exist .git (
    color 0C
    echo ERROR: Git repository not found!
    pause
    exit /b 1
)

echo Checking Git status...
git status

echo.
echo ======================================================
echo PUSH OPTIONS:
echo ======================================================
echo.
echo Option 1: QUICK PUSH (if repo exists on GitHub)
echo   → Create repo first: https://github.com/new
echo   → Name: online-food-ordering-system
echo   → Then click Option 1
echo.
echo Option 2: SHOW COMMITS (view what will be pushed)
echo.
echo Option 3: EXIT
echo.
set /p choice="Choose option (1/2/3): "

if "%choice%"=="1" (
    color 0E
    echo.
    echo Pushing to GitHub...
    echo Repository: https://github.com/Pratyusha87/online-food-ordering-system.git
    echo.
    echo When prompted for password:
    echo → Use your Personal Access Token (from https://github.com/settings/tokens)
    echo.
    git push -u origin main
    
    if %errorlevel% equ 0 (
        color 0A
        echo.
        echo ===== SUCCESS! =====
        echo Your code is now on GitHub!
        echo Visit: https://github.com/Pratyusha87/online-food-ordering-system
    ) else (
        color 0C
        echo.
        echo ===== PUSH FAILED =====
        echo Did you create the repository? https://github.com/new
        echo Do you have the correct PAT token?
    )
) else if "%choice%"=="2" (
    color 0E
    echo.
    echo Recent commits that will be pushed:
    echo.
    git log --oneline -10
) else (
    color 0F
    echo Exiting...
    exit /b 0
)

echo.
echo Press any key to continue...
pause >nul
