@echo off
title Site editor - James Justice
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js is needed. Install it from https://nodejs.org and try again. & pause & exit /b)
node edit-server.js --open
pause
