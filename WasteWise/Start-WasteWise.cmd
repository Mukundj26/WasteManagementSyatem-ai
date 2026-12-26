@echo off
cd /d "%~dp0"
if not exist .venv\Scripts\python.exe (
    py -3.12 -m venv .venv || goto failure
)
if not exist .venv\ready (
   .venv\Scripts\python.exe -m pip install -r requirements.txt || goto failure
   echo OK > .venv\ready
)
echo Open http://127.0.0.1:8000 after startup. To stop, press Ctrl+C.
.venv\Scripts\python.exe -m uvicorn main:app --host 127.0.0.1 --port 8000
if errorlevel 1 goto failure
exit /b
:failure
echo Check Python 3.12, the Python launcher, internet access and port 8000. See README.md.
pause
