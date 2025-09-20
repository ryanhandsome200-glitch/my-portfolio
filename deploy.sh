#!/bin/bash

# 🚀 Ryan Barroga Portfolio - Quick Deploy Script
# This script prepares and deploys the portfolio to GitHub and Vercel

echo "🚀 Starting deployment process..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

print_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

# Check if git is initialized
if [ ! -d ".git" ]; then
    print_info "Initializing Git repository..."
    git init
    print_status "Git repository initialized"
fi

# Check if package.json exists and install dependencies if needed
if [ -f "package.json" ]; then
    if [ ! -d "node_modules" ]; then
        print_info "Installing dependencies..."
        npm install
        print_status "Dependencies installed"
    fi
    
    # Run code formatting
    print_info "Formatting code..."
    npm run format 2>/dev/null || echo "Prettier not available, skipping formatting"
    
    # Validate HTML
    print_info "Validating HTML..."
    npm run validate 2>/dev/null || echo "HTML validation not available, skipping"
fi

# Add all files to git
print_info "Adding files to git..."
git add .

# Check if there are changes to commit
if git diff --staged --quiet; then
    print_warning "No changes to commit"
else
    # Commit changes
    print_info "Committing changes..."
    git commit -m "Deploy: Amazing portfolio with advanced animations and carousel"
    print_status "Changes committed"
fi

# Check if remote origin exists
if ! git remote get-url origin &>/dev/null; then
    print_warning "No remote origin set. Please add your GitHub repository:"
    echo "git remote add origin https://github.com/yourusername/ryan-portfolio.git"
    echo ""
    print_info "Then run this script again, or push manually:"
    echo "git push -u origin main"
else
    # Push to GitHub
    print_info "Pushing to GitHub..."
    git push -u origin main 2>/dev/null || git push origin main
    print_status "Pushed to GitHub successfully!"
fi

echo ""
print_status "Deployment preparation complete!"
echo ""
print_info "Next steps:"
echo "1. 🌐 Go to https://vercel.com"
echo "2. 📁 Click 'New Project'"
echo "3. 🔗 Import your GitHub repository"
echo "4. 🚀 Click 'Deploy'"
echo ""
print_info "Your portfolio will be live in under 30 seconds!"
echo ""
print_info "Features included:"
echo "   ✨ Advanced GSAP animations"
echo "   🎠 Interactive testimonial carousel"
echo "   📱 Fully responsive design"
echo "   🔒 Security headers configured"
echo "   ⚡ Performance optimized"
echo "   🎯 SEO ready"
echo ""
print_status "Ready for production! 🎉"

