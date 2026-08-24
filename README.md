# Flipkart Playwright Checkout Flow

This project is set up to open the Flipkart homepage and prepare a login-to-checkout test flow in Playwright.

## Setup

```powershell
npm install
```

Create a `.env` file or set environment variables before running the real login flow:

```powershell
$env:FLIPKART_USERNAME="your_mobile_number_or_email"
$env:FLIPKART_PASSWORD="your_password"
```

## Run the test

```powershell
npx playwright test
```

The default run checks that the Flipkart homepage loads successfully. When both `FLIPKART_USERNAME` and `FLIPKART_PASSWORD` are available, the script continues through the login, product search, cart, and checkout steps.
