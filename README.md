# Saucedemo Playwright QA Project

A Page Object Model automation suite for [saucedemo.com](https://www.saucedemo.com), built with Playwright + TypeScript.

## Structure

```
pages/          Page Object classes (LoginPage, InventoryPage, CartPage, CheckoutPage)
tests/          Test specs (login.spec.ts, checkout.spec.ts) + shared test-data.ts
playwright.config.ts
```

## Setup (run this on your own machine)

```bash
npm install
npx playwright install        # downloads browser binaries
npm test                      # run all tests headless
npm run test:headed           # run with browser visible
npm run test:ui               # interactive UI mode
npm run report                # view the last HTML report
```

## What this project demonstrates

- **Page Object Model** — locators and actions live in `pages/`, test logic lives in `tests/`. When the UI changes, you update one file, not every test.
- **Login coverage** — valid credentials, invalid password, locked-out user, empty username, empty password.
- **Checkout flow coverage** — single-product and multi-product end-to-end purchase flows.
- **Test isolation** — every test gets its own fresh browser context (Playwright default), so tests never share cart/session state. This is what prevents the classic "test passes alone, fails in the full suite" flakiness caused by shared state.
- **Debugging config** — `trace: 'retain-on-failure'`, screenshots and video on failure, so a failing run in CI can be diagnosed with the trace viewer without needing to reproduce it locally first.

## Note on running in this environment

Browser binaries (`npx playwright install`) require downloading from Playwright's CDN, which isn't reachable from this sandboxed environment — so the tests are written and type-checked here but should be run on your own machine or in your CI pipeline.
