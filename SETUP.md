#!/bin/bash

echo "🚀 Starting Wassel Project Setup..."

# 1. Check for Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install it from https://nodejs.org/"
    exit 1
fi

# 2. Install Dependencies
echo "📦 Installing dependencies..."
npm install

# 3. Setup Environment Variables
if [ ! -f .env ]; then
    echo "⚙️  Creating .env file..."
    cp .env.example .env
    echo "⚠️  IMPORTANT: Please open .env and add your Supabase keys!"
else
    echo "✅ .env file already exists."
fi

# 4. Initialize Git
if [ ! -d .git ]; then
    echo "🔧 Initializing Git repository..."
    git init
    git branch -m main
    echo "✅ Git initialized."
else
    echo "✅ Git already initialized."
fi

# 5. Build Check
echo "🏗️  Verifying build..."
npm run build

echo ""
echo "🎉 Setup Complete!"
echo ""
echo "To start the application:"
echo "  npm run dev"
echo ""
echo "To publish to GitHub:"
echo "  1. Create a new repository on GitHub (https://github.com/new)"
echo "  2. Run: git add ."
echo "  3. Run: git commit -m 'Initial commit'"
echo "  4. Run: git remote add origin <YOUR_GITHUB_REPO_URL>"
echo "  5. Run: git push -u origin main"