@echo off
setlocal
set "PATCH=%~dp0integrar-mago.patch"
for %%I in ("%~dp0..\..\..\dungeon4fun") do set "GAME=%%~fI"

if not exist "%GAME%\main.js" goto :wrong_folder
if not exist "%PATCH%" goto :missing_patch

git -C "%GAME%" apply --check "%PATCH%" >nul 2>&1
if not errorlevel 1 goto :apply
git -C "%GAME%" apply --reverse --check "%PATCH%" >nul 2>&1
if not errorlevel 1 goto :start
git -C "%GAME%" apply --check "%PATCH%"
echo O patch nao foi aplicado. Veja o erro do Git acima.
goto :failed

:apply
git -C "%GAME%" apply "%PATCH%"
if errorlevel 1 goto :failed

:start
pushd "%GAME%"
if errorlevel 1 goto :failed
node scripts\validate-art-manifests.js
if errorlevel 1 goto :game_failed
echo Mago atualizado. Abrindo o jogo com node main.js.
node main.js
if errorlevel 1 goto :game_failed
popd
exit /b 0

:wrong_folder
echo main.js nao encontrado em "%GAME%".
goto :failed

:missing_patch
echo Patch nao encontrado em "%PATCH%".
goto :failed

:game_failed
popd
:failed
pause
exit /b 1
