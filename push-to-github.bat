@echo off
echo ========================================
echo Pushing Diwali Website to GitHub
echo ========================================
echo.

REM Initialize git if needed
git init

REM Add remote repository
git remote remove origin 2>nul
git remote add origin https://github.com/piyush06singhal/festivehub.git

REM Add all files
echo Adding all files...
git add .

REM Commit changes
echo Committing changes...
git commit -m "Complete Diwali Festival Website - All features working"

REM Set main branch
git branch -M main

REM Push to GitHub
echo Pushing to GitHub...
git push -u origin main

echo.
echo ========================================
echo Done! Check: https://github.com/piyush06singhal/festivehub
echo ========================================
pause
