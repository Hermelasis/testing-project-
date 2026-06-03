# OpenCart Testing Automation Project

## Overview
This project performs Software Verification, Validation, and Testing (SVVT) on the OpenCart Demo application.

## Technologies
- Playwright
- JavaScript
- Lighthouse
- GitHub

## Testing Scope
### Functional Testing
- Authentication
- Product Browsing
- Search
- Cart Operations
- Checkout

### Security Testing
- SQL Injection Validation
- XSS Validation
- Session Protection

### Performance Testing
- Lighthouse Audit

## Test Statistics

### Manual Testing
- 16 Test Cases

### Automated Testing
- 29 Playwright Tests
- 25 Passed
- 4 Failed

## Project Structure

tests/
pages/
utils/
playwright.config.js

## Test Suites
- Auth Flow Suite
- Shopping Flow Suite
- Navigation & Search Suite
- Security Suite
- Performance & UI Suite

## How to Run

```bash
npm install
npx playwright install
npx playwright test