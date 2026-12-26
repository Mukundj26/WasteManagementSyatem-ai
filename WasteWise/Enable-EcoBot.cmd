@echo off
where ollama >nul 2>&1
if errorlevel 1 (
 echo Install Ollama for Windows from https://ollama.com/download and start it.
 pause
 exit /b 1
)
ollama list >nul 2>&1
if errorlevel 1 (
 start "Local Ollama" ollama serve
 timeout /t 5 >nul
)
ollama pull qwen2.5:1.5b
if errorlevel 1 (
 echo Model download failed. Check your Ollama service and internet access.
) else (
 echo Open EcoBot and check for Generated with Ollama below the reply.
)
pause
