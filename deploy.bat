@echo off
rem ============================================================
rem  integrating-simplification - companion site: deploy online
rem  Option A: Cloudflare Pages via wrangler  - free, recommended
rem  Option B: GitHub Pages via git push      - if this folder is a repo
rem ============================================================
setlocal
cd /d "%~dp0"
rem --- keep the private kit access codes out of the published site ---
if exist "access-codes.txt" move /y "access-codes.txt" "%TEMP%\integrating-simplification-access-codes.txt" >nul 2>&1
set "BOOK=..\..\books\integrating simplication book"
set "DELIV=..\..\books\integrating simplication book\deliverables"
set "SKILL=..\..\skills\nandram-integrating-simplification"

echo [1/2] Syncing assets from the book folder...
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
powershell -NoProfile -Command "Compress-Archive -Path '%SKILL%\*' -DestinationPath 'assets\downloads\integrating-simplification-skill.zip' -Force" >nul 2>&1

echo [2/2] Deploying...
echo.
echo === Option A: Cloudflare Pages ===
where npx >nul 2>&1
if errorlevel 1 goto no_npx
echo Deploying with wrangler... first run will ask you to log in to Cloudflare.
call npx wrangler pages deploy . --project-name integrating-simplification --commit-dirty=true
if not errorlevel 1 goto done
echo Wrangler failed or was cancelled - trying the git option...
goto try_git

:no_npx
echo npx not found. Install Node.js from https://nodejs.org to use Cloudflare Pages.

:try_git
echo.
echo === Option B: GitHub Pages ===
if not exist ".git" goto git_help
git add -A
git commit -m "Site update %date% %time%"
git push
echo Pushed. If GitHub Pages is enabled on this repo - Settings, Pages, main branch - the site updates automatically.
goto done

:git_help
echo This folder is not a git repository yet. One-time setup:
echo   git init
echo   git add -A
echo   git commit -m "first"
echo   Create an empty repo on github.com, then:
echo   git remote add origin https://github.com/YOURNAME/integrating-simplification.git
echo   git branch -M main
echo   git push -u origin main
echo   Then on GitHub: Settings, Pages, Deploy from branch, main, root.

:done
if exist "%TEMP%\integrating-simplification-access-codes.txt" move /y "%TEMP%\integrating-simplification-access-codes.txt" "access-codes.txt" >nul 2>&1
echo.
echo Deploy script finished.
pause
endlocal
