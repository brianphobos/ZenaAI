#!/bin/bash
# ZenaAI Quick Setup Script
# Run this script when you return to quickly set up the development environment

echo "🚀 ZenaAI Platform - Quick Setup"
echo "================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed"
    echo "📥 Please install Node.js from: https://nodejs.org"
    echo "   Download the LTS version and restart terminal after installation"
    exit 1
else
    echo "✅ Node.js is installed: $(node --version)"
fi

# Check if npm is available
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not available"
    exit 1
else
    echo "✅ npm is available: $(npm --version)"
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Check if .env.local exists
if [ ! -f ".env.local" ]; then
    echo "⚙️ Creating .env.local from example..."
    cp .env.local.example .env.local
    echo "📝 Please edit .env.local with your API keys:"
    echo "   - GitHub OAuth credentials"
    echo "   - Supabase URL and keys"
    echo "   - Stripe keys (optional)"
else
    echo "✅ .env.local already exists"
fi

# Check if Git is initialized
if [ ! -d ".git" ]; then
    echo "🔧 Initializing Git repository..."
    git init
    echo "📝 Ready to commit and push to GitHub"
else
    echo "✅ Git repository already initialized"
fi

echo ""
echo "🎉 Setup complete! Next steps:"
echo "1. Edit .env.local with your API keys"
echo "2. Run: npm run dev"
echo "3. Open: http://localhost:3000"
echo "4. Upload to GitHub using instructions in PROJECT_DOCUMENTATION.md"
echo ""
echo "📚 Full documentation: PROJECT_DOCUMENTATION.md"