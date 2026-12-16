# Practice Software Testing

End-to-end UI tests for [Practice Software Testing (Toolshop)](https://practicesoftwaretesting.com), a public demo web shop for practising test automation. The tests are written in TypeScript with [Playwright](https://playwright.dev) and run in Chromium, Firefox and WebKit.

The suite currently covers logging in with valid credentials.

## Getting started

You need [Node.js](https://nodejs.org) installed.

```bash
npm ci
npx playwright install
```

## Running the tests

```bash
npm test                                # all tests in all browsers
npx playwright test --project=chromium                     # Chromium only
npx playwright show-report              # open the last HTML report
```
