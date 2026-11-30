@echo off
setlocal
cd /d "%~dp0"
set "HEROS_PHP=%~dp0runtime\php.exe"
if not exist "%HEROS_PHP%" set "HEROS_PHP=%~dp0..\php\php.exe"
if not exist "%HEROS_PHP%" set "HEROS_PHP=php.exe"
echo Le phare des brumes : http://127.0.0.1:8127
echo Ouvrez cette adresse dans votre navigateur. Ctrl+C pour arreter.
"%HEROS_PHP%" -n -d display_errors=1 -S 127.0.0.1:8127 -t public
pause
