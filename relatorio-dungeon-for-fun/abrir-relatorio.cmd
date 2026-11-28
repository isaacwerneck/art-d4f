@echo off
cd /d "%~dp0"
node servidor.cjs --abrir
if errorlevel 1 pause
