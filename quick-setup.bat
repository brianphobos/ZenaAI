@echo off
REM ZenaAI Quick Setup Script for Windows
REM Run this script when you return to quickly set up the development environment

echo 🚀 ZenaAI Platform - Quick Setup
echo =================================

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed
    echo 📥 Please install Node.js from: https://nodejs.org
    echo    Download the LTS version and restart terminal after installation
    pause
    exit /b 1
) else (
    echo ✅ Node.js is installed
    node --version
)

REM Check if npm is available
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm is not available
    pause
    exit /b 1
) else (
    echo ✅ npm is available
    npm --version
)

REM Install dependencies
echo 📦 Installing dependencies...
npm install

REM Check if .env.local exists
if not exist ".env.local" (
    echo ⚙️ Creating .env.local from example...
    copy .env.local.example .env.local
    echo 📝 Please edit .env.local with your API keys:
    echo    - GitHub OAuth credentials
    echo    - Supabase URL and keys
    echo    - Stripe keys (optional)
) else (
    echo ✅ .env.local already exists
)

REM Check if Git is initialized
if not exist ".git" (
    echo 🔧 Initializing Git repository...
    git init
    echo 📝 Ready to commit and push to GitHub
) else (
    echo ✅ Git repository already initialized
)

echo.
echo 🎉 Setup complete! Next steps:
echo 1. Edit .env.local with your API keys
echo 2. Run: npm run dev
echo 3. Open: http://localhost:3000
echo 4. Upload to GitHub using instructions in PROJECT_DOCUMENTATION.md
echo.
echo 📚 Full documentation: PROJECT_DOCUMENTATION.md
pause