@echo off
cd /d "%~dp0"
where python >nul 2>nul
if %errorlevel%==0 (
  start "" http://localhost:8765/index.html
  echo Servidor local en http://localhost:8765  (cierra esta ventana para detenerlo)
  python -m http.server 8765
) else (
  start "" index.html
)
