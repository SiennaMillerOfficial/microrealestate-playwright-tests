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

## What is tested

| File in `tests/website/` | Checks |
|---|---|
| `home.spec.ts` | The English home page loads with the right title, language, heading and menu |
| `languages.spec.ts` | English, French, German, Portuguese and Spanish pages load with a translated menu |
| `menu.spec.ts` | Each menu link scrolls to its section |
| `external-links.spec.ts` | GitHub and Ko-fi links have the right address and open in a new tab |
| `screenshot-viewer.spec.ts` | Every screenshot opens full size; the Close button and Escape close it |
| `install.spec.ts` | The Copy buttons copy the install and update commands |
| `phone.spec.ts` | On a phone-size screen the menu is hidden and no language version scrolls sideways |
| `redirect.spec.ts` | The site root redirects an English browser to `/en/` |

To run one file, add its name: `npm test -- menu`.

## Project layout

- `pages/`: page objects, which hold the locators
- `test-data/`: the language codes and menu labels the tests expect
- `tests/`: the tests
