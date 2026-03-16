#!/bin/bash
echo ""
echo "=================================================="
echo "  📚 CPU Library System - Quick Setup"
echo "=================================================="
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
  echo "❌ Node.js is not installed. Please install Node.js 18+ first."
  echo "   Download: https://nodejs.org"
  exit 1
fi

echo "✅ Node.js $(node -v) found"

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
  echo "❌ npm install failed"
  exit 1
fi

echo ""
echo "🗄️  Setting up database..."
npx prisma db push

if [ $? -ne 0 ]; then
  echo "❌ Database setup failed. Check your .env DATABASE_URL"
  exit 1
fi

echo ""
echo "🌱 Seeding sample data..."
npm run db:seed

echo ""
echo "=================================================="
echo "  ✅ Setup complete!"
echo "=================================================="
echo ""
echo "  Run:  npm run dev"
echo "  Open: http://localhost:3000"
echo ""
echo "  Admin:   admin@cpu.edu.ph / admin123"
echo "  Student: maria@cpu.edu.ph / student123"
echo ""
