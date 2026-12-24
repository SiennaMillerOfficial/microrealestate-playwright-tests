# MicroRealEstate Playwright Tests

Playwright and TypeScript tests for the [MicroRealEstate website](https://microrealestate.app/en/).

This is an unofficial project. It is not connected to or endorsed by MicroRealEstate.

## Setup

```bash
npm install
npx playwright install chromium
```

## Run the tests

```bash
npm test
```

To watch the tests in a browser window, run `npm run test:headed`. To open the last HTML report, run `npm run report`.

The tests run against the live website, so they use one worker to keep the load low.

## Current tests

- `tests/website/home.spec.ts`: the English home page loads with the right title, language and a main heading, and its main menu lists the four page sections.

Page objects, which hold the shared locators, are in `pages/`.
