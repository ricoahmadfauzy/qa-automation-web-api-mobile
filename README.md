# 🚀 QA Automation Take Home Project

A comprehensive automation testing framework built using **Playwright**, **Appium**, and **Allure Reporting** for **Web**, **API**, and **Mobile** testing.

---

# 📋 Features

✅ Web Automation Testing

✅ API Automation Testing

✅ Mobile Automation Testing

✅ Page Object Model (POM)

✅ Environment Configuration

✅ Test Data Management

✅ Allure Reporting

✅ GitHub Actions CI/CD

---

# 🛠 Tech Stack

| Technology     | Purpose                |
| -------------- | ---------------------- |
| Playwright     | Web & API Automation   |
| Appium         | Mobile Automation      |
| WebdriverIO    | Mobile Driver          |
| Allure         | Test Reporting         |
| GitHub Actions | Continuous Integration |
| JavaScript     | Test Development       |

---

# 📁 Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── fixtures/
│   └── mobile/
│
├── pages/
│   ├── web/
│   └── mobile/
│
├── test-data/
│
├── tests/
│   ├── web/
│   ├── api/
│   └── mobile/
│
├── utils/
│
├── setup.sh
├── run-all.sh
├── generate-report.sh
│
├── playwright.config.js
├── package.json
└── README.md
```

---

# ⚙️ Environment Setup

Create a `.env` file from `.env.example`.

Example:

```env
# Web
WEB_BASE_URL=https://www.saucedemo.com
WEB_USERNAME=standard_user
WEB_PASSWORD=secret_sauce

# API
API_BASE_URL=https://restful-booker.herokuapp.com

# Mobile
MOBILE_PLATFORM=Android
MOBILE_DEVICE=Android Emulator

MOBILE_USERNAME=bob@example.com
MOBILE_PASSWORD=10203040
```

---

# 🚀 Quick Start

### Setup Project

```bash
./setup.sh
```

This script installs:

* Node dependencies
* Playwright browsers
* Required project dependencies

---

### Run All Tests

```bash
./run-all.sh
```

Runs:

* Web Tests
* API Tests
* Mobile Tests

---

### Generate Allure Report

```bash
./generate-report.sh
```

Open report:

```bash
npx allure open allure-report
```

---

# 🧪 Run Individual Test Suites

### Web Tests

```bash
npm run test:web
```

### API Tests

```bash
npm run test:api
```

### Mobile Tests

```bash
npm run test:mobile
```

---

# 📱 Mobile Automation Prerequisites

Before running mobile tests, ensure:

* Android Studio installed
* Android Emulator running
* Java 17 installed
* Appium Server running

Start Appium:

```bash
npx appium
```

Verify Emulator:

```bash
adb devices
```

Expected:

```text
List of devices attached
emulator-5554 device
```

---

# 📊 Reporting

### Playwright Report

```bash
npx playwright show-report
```

### Allure Report

Generate:

```bash
./generate-report.sh
```

Open:

```bash
npx allure open allure-report
```

---

# 🔄 Continuous Integration

GitHub Actions automatically executes:

* Web Tests
* API Tests

Triggers:

* Push to `main`
* Pull Request to `main`

Workflow location:

```text
.github/workflows/playwright.yml
```

---

# 🎯 Test Coverage

## Web

* User Login
* Product Validation
* UI Assertions

## API

* Create Booking
* Get Booking
* Update Booking
* Delete Booking
* Response Validation

## Mobile

* Login Flow
* Form Interaction
* Swipe Gesture
* Hidden Product Discovery

---

# 🏗 Framework Design

This framework follows industry-standard automation practices:

* Page Object Model (POM)
* Reusable Fixtures
* Centralized Configuration
* Environment-Based Data
* Test Data Separation
* Reporting Integration
* CI/CD Automation

The framework is designed to be scalable, maintainable, and easy to extend for future automation needs.

---

# ✅ CI Status

GitHub Actions is configured to validate the framework automatically on every push and pull request.

This ensures continuous feedback and maintains test reliability throughout development.
