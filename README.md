# Testing

Holds the test automation for modules within the cluster. This should only be used for testing that involves multiple modules at once: ie using a frontend ui test to exercise backend changes.

It's a single Playwright project. It runs on the Mac, not in a container, against the cluster's published ports. Each frontend app and backend service gets its own folder under `tests/` (`tests/<app>/` or `tests/<service>/`) and its own Playwright project with the same name.

## Setup

From the repo root:

1. `nvm use` (Node 22)
2. `npm ci`
3. `npx playwright install chromium`
4. `cp .env.example .env`, then fill in `TEST_USER_EMAIL` and `TEST_USER_PASSWORD`. The test user is shared by all the apps and must be able to log into each.

## Run

The cluster must already be running (`docker compose up -d` from `kcm-cluster`). Then, from the repo root:

| command                 | does                                   |
| ----------------------- | -------------------------------------- |
| `npm test`              | run every project's tests              |
| `npm run test:frontend` | run the frontend app projects only     |
| `npm run test:backend`  | run the backend service projects only  |
| `npm run test:ui`       | open Playwright's UI mode              |
| `npm run report`        | open the HTML report from the last run |
| `npm run lint`          | oxlint, applying automatic fixes       |
| `npm run lint:ci`       | oxlint check only                      |
| `npm run format`        | oxfmt (rewrites files)                 |
| `npm run format:ci`     | oxfmt check only                       |
| `npm run typecheck`     | type check with `tsc`                  |

Run a single app, device or service with `--project`, e.g. `npm test -- --project=mykcm`, `npm test -- --project='kcm-mobile*'` (desktop and Android) or `npm test -- --project=auth-api`.

The same commands are available as VS Code tasks: "playwright tests" (the default test task) and "lint and format".

## Frontend tests

Browser tests for the frontend apps, against their cluster URLs:

| project      | app        | URL                    |
| ------------ | ---------- | ---------------------- |
| `mykcm`      | mykcm-v2   | https://localhost:9080 |
| `gatekeeper` | gatekeeper | https://localhost:9082 |
| `kcm-mobile` | kcm-mobile | https://localhost:9084 |

mykcm and kcm-mobile each also have an `-android` project using Playwright's Pixel 7 emulation.

Each app has a `<app>-setup` project (`tests/<app>/auth.setup.ts`) that logs in through that app's own login page and saves the session to `playwright/.auth/<app>.json`. The app's tests (`tests/<app>/*.spec.ts`) start from that session.

kcm-mobile keeps its login in IndexedDB, not cookies or localStorage, so its setup saves the session with `storageState({ indexedDB: true, ... })`. Without that, its tests start logged out.

### Writing new frontend tests

Record the steps instead of writing them by hand. Run the app's login setup first (`npx playwright test --project=<app>-setup`), so its saved session is up to date.

#### VS Code extension (everyday use)

Install "Playwright Test for VS Code" (`ms-playwright.playwright`). The Playwright section of the Testing sidebar has:

- **Record new**: creates a new test file and records your clicks into it.
- **Record at cursor**: records into an existing test at the cursor. Write the test's shell first (e.g. `await page.goto("/")`), then record from there.
- **Pick locator**: hover over an element to get its locator, for writing `expect` checks.

The extension reads `playwright.config.ts`, so pick the app's project before recording. If the recording doesn't start logged in, use codegen below.

#### codegen (starts logged in, writes the file)

From the repo root:

```sh
npx playwright codegen \
  --load-storage=playwright/.auth/mykcm.json \
  --ignore-https-errors \
  -o tests/mykcm/newFlow.spec.ts \
  https://localhost:9080
```

- `--load-storage` starts from the session the login setup saved.
- `-o` writes the recorded test straight to the file.
- `--device="Pixel 7"` records with phone emulation.

#### Pausing inside a test

Add `await page.pause()` to a test and run it with `--headed`, e.g. `npx playwright test --project=mykcm --headed tests/mykcm/home.spec.ts`. The test stops there, already logged in and at that step, and opens the Playwright Inspector. Its Record button records from that point. Copy the output into the test, then remove the `page.pause()`.

#### After recording

Recorded code needs a little cleanup:

- Change full URLs to paths (`page.goto("/login")`), so the project's `baseURL` applies.
- Give the test a real name.
- Replace clicks that only check an element is there with `await expect(...).toBeVisible()`.
- Run `npm run format` and `npm run lint`.

## Backend tests

API tests for the backend services, with no browser. Each service has a folder and project named after its compose service, e.g. `tests/auth-api/` and project `auth-api`. Every backend service name ends in `-api`, which is how `test:backend` selects them.

| project    | service  | API root                      |
| ---------- | -------- | ----------------------------- |
| `auth-api` | auth-api | http://localhost:9680/api/v1/ |

Tests import `test` and `expect` from `fixtures/api.ts` instead of `@playwright/test`. Its fixtures:

- `api`: one client per service (e.g. `api.auth`), with no auth.
- `authedApi`: the same clients, sending the test user's token as `Authorization: Bearer`.
- `session`: the test user's `token` and `userId`. It logs in through auth-api once per worker.

Request paths have no leading slash, e.g. `api.auth.get("ping")`. A leading `/` resolves against the host root and drops the `/api/v1/` prefix.

To add a service, add its API root to `services` and `newClients()` in `fixtures/api.ts`, and its name to `services` in `playwright.config.ts`.
