#!/bin/bash

echo "Generating Allure Report..."

npx allure generate allure-results --clean

echo ""
echo "Opening Allure Report..."

npx allure open allure-report