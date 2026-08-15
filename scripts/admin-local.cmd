@echo off
setlocal
set PHP_DIR=%~dp0..\tools\php
set PHP_EXE=%PHP_DIR%\php.exe
if not exist "%PHP_EXE%" (
  echo PHP not found. Run npm run admin:setup first.
  exit /b 1
)
cd /d "%~dp0..\public"
"%PHP_EXE%" -S localhost:8080
