@echo off
rem ============================================================
rem  integrating-simplification - companion site: local preview
rem  Syncs assets from the book folder, zips the skill,
rem  then serves at http://localhost:8742
rem ============================================================
setlocal
cd /d "%~dp0"
set "BOOK=..\..\books\integrating simplication book"
set "DELIV=..\..\books\integrating simplication book\deliverables"
set "SKILL=..\..\skills\nandram-integrating-simplification"

echo [1/3] Syncing assets from the book folder...
if not exist "assets\downloads" mkdir "assets\downloads"
if not exist "assets\figures"   mkdir "assets\figures"
copy /y "%BOOK%\book cover.jpg" "assets\cover.jpg" >nul 2>&1
copy /y "%BOOK%\productFlyer_978-3-319-11724-9.pdf" "assets\downloads\" >nul 2>&1
for /r "%DELIV%\ppt\book" %%f in (*.pptx) do copy /y "%%f" "assets\downloads\" >nul 2>&1
copy /y "%DELIV%\workbook\*.pdf"   "assets\downloads\" >nul 2>&1
copy /y "%DELIV%\book-short\*.pdf" "assets\downloads\" >nul 2>&1
copy /y "%DELIV%\posters\*.svg"    "assets\downloads\" >nul 2>&1
copy /y "%DELIV%\posters\*.pdf"    "assets\downloads\" >nul 2>&1
copy /y "%DELIV%\consulting\*.md"  "assets\downloads\" >nul 2>&1
copy /y "%DELIV%\instrument\*.xlsx" "assets\downloads\" >nul 2>&1
robocopy "%DELIV%\media\svg" "assets\figures" *.svg /njh /njs /ndl /nc /ns >nul 2>&1

echo [2/3] Building skill zip...
powershell -NoProfile -Command "Compress-Archive -Path '%SKILL%\*' -DestinationPath 'assets\downloads\integrating-simplification-skill.zip' -Force" >nul 2>&1

echo [3/3] Starting local server...
set "PYCMD="
py -3 -V >nul 2>&1
if not errorlevel 1 set "PYCMD=py -3"
if defined PYCMD goto serve
python -V >nul 2>&1
if not errorlevel 1 set "PYCMD=python"
if defined PYCMD goto serve
goto nopython

:serve
echo Serving at http://localhost:8742 - keep this window open, Ctrl+C to stop.
start "" "http://localhost:8742"
%PYCMD% -m http.server 8742
goto end

:nopython
echo Python not found - opening the site directly from disk instead.
echo Everything works this way - only the AskAI chat may need the deployed site.
start "" "%~dp0index.html"
pause

:end
endlocal
