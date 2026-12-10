@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js is required: https://nodejs.org & pause & exit /b)
if not exist .firebaserc (echo First run: choose your Firebase project & call npx -y firebase-tools login & call npx -y firebase-tools use --add)
call npx -y firebase-tools deploy --only hosting,firestore:rules
pause
