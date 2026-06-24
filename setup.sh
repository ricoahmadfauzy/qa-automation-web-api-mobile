#!/bin/bash

echo "================================="
echo "QA Automation Take Home Setup"
echo "================================="

echo ""
echo "Installing dependencies..."
npm install

echo ""
echo "Installing Playwright browsers..."
npx playwright install --with-deps

echo ""
echo "Setup completed successfully!"
echo ""
echo "Available commands:"
echo "npm run test:web"
echo "npm run test:api"
echo "npm run test:mobile"
echo "npm test"