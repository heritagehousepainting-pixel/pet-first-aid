#!/bin/bash
# PetFirstAid Deployment Script

echo "Deploying PetFirstAid to Vercel..."
echo ""

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "Installing Vercel CLI..."
    npm install -g vercel
fi

# Check if logged in
vercel whoami &> /dev/null
if [ $? -ne 0 ]; then
    echo "Not logged in to Vercel. Please run:"
    echo "  vercel login"
    echo ""
    echo "Then run this script again."
    exit 1
fi

# Deploy
cd "$(dirname "$0")"

echo "Running Vercel build and deploy..."
npx vercel --prod

echo ""
echo "Deployment complete!"
