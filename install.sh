#!/bin/bash

# Installation script for multi-select-react development

echo "📦 Installing Multi-Select React Component..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

echo "✓ Node.js version: $(node --version)"
echo "✓ npm version: $(npm --version)"

# Install dependencies
echo ""
echo "📥 Installing npm dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo ""
echo "✓ Dependencies installed successfully!"
echo ""
echo "📚 Available commands:"
echo "  npm run build    - Build the component for production"
echo "  npm run dev      - Watch mode for development"
echo "  npm run test     - Run tests"
echo ""
echo "🚀 Next steps:"
echo "  1. npm run build  - Build the component"
echo "  2. Check the GUIDE.md for usage examples"
echo ""
echo "✨ Setup complete!"
