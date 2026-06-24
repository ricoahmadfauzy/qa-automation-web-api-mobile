#!/bin/bash

set -e

echo "Running Web Tests..."
npm run test:web

echo ""
echo "Running API Tests..."
npm run test:api

echo ""
echo "Running Mobile Tests..."
npm run test:mobile