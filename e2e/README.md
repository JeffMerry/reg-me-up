# F-01 browser tests

## Final integrated QA — Issue #73

On Windows with Docker Desktop running, first install the managed browser with `npx playwright install chromium`, then run `npm run test:e2e:local` from the root. This reuses the local Compose preparation helper, reads its actual published PostgreSQL port, prepares the test DB and guard, and supplies app/test URLs plus a temporary synthetic session secret to the complete browser suite (including F07/F08 and the new Final journey). Environment values are restored on exit. It retains the volume and does not change CI setup. Close other processes on43170/43171 before starting. A Playwright browser installation is needed once per installed Playwright version.

With the same guarded database environment documented below, run `npx playwright test e2e/final-acceptance.spec.ts e2e/f-07.spec.ts`. The three new integrated cases exercise registration, cancellation, re-registration, owner check-in and the distinct-person report at320/390/1440px; repeat check-in must return the original attendance ID/time, and the cancelled old registration must remain ineligible. IDs/statuses are attached to the Playwright report. The fixture explicitly moves its isolated event into the check-in window after registration; there is no production clock endpoint or claim of real elapsed time. Synthetic UUID accounts and scoped cleanup require no seeded account password for these two files. Existing regression suites still require their documented seed setup.

`npm run typecheck` now checks browser specs/config too. `--list --reporter=list` checks discovery without rewriting the HTML evidence report and does not run browser assertions. Developer automation does not replace independent UAT; current results and the local TCP blocker are recorded in [Final QA/UAT](../docs/sprints/sprint-3/final-qa-uat.md).

## F-05 cancellation

After applying all migrations and seeding the guarded test database, use the same environment below and run `npx playwright test e2e/f-05.spec.ts` (or `npx playwright test` for regression). Verify PostgreSQL connection time zone is UTC. F-05 uses seeded P1/O1 and `SEED_PASSWORD`, creates unique event/registration fixtures, then removes only its own rows. It covers persisted cancellation/re-registration, confirmation keyboard/focus at 320/390/1440px, pending and denied requests, lost-response reconciliation including cached-detail reopening, session expiry, started-event rejection, and paginated ACTIVE lookup. Full backend boundary/race/restart checks live in `server/tests/integration/cancellation.test.ts`.

## Shared setup

Use two distinct disposable PostgreSQL databases on the same server. Prepare, migrate and seed the test database using the synthetic seed instructions in the root README, then create its `regmeup_test_guard` marker. Keep the application database URL separately; the suite verifies both live identities and the marker before browser actions. The suite creates synthetic-account sessions and does not reset either database.

From the repository root in PowerShell, replace both example URLs and use the same synthetic password that initially seeded the test database:

```powershell
$env:NODE_ENV = 'test'
$env:E2E_APP_DATABASE_URL = 'postgresql://user:password@localhost:5432/regmeup_app'
$env:TEST_DATABASE_URL = 'postgresql://user:password@localhost:5432/regmeup_test'
$env:DATABASE_URL = $env:TEST_DATABASE_URL
$env:SESSION_SECRET = 'replace-with-a-test-only-secret-at-least-32-characters'
$env:SEED_PASSWORD = 'replace-with-the-synthetic-test-seed-password'
npx playwright install chromium
npx playwright test e2e/f-01.spec.ts
```

The Playwright configuration starts dedicated server and Vite processes on ports 43170 and 43171 and refuses to reuse existing services. Close any service occupying either port before testing. To use an already installed Chromium-compatible executable instead of the Playwright-managed browser, set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to its full path. Use a separate test-only secret; do not put real credentials in the repository or test output.

## Test artifacts

The E2E application origin is `http://127.0.0.1:43171`. Both web servers and the API proxy use explicit IPv4 addresses. The backend runs once with `npm --workspace server run start:e2e` rather than watch mode; readiness checks `/api/ready`, and server stdout/stderr are included in Playwright output for startup diagnostics.

Every E2E case automatically saves a screenshot under `docs/evidence/e2e/.playwright-artifacts/`. Failed cases also retain a Playwright trace and video in that folder. The HTML report is generated at `docs/evidence/e2e/.playwright-report/index.html`; open it with `npx playwright show-report docs/evidence/e2e/.playwright-report`. These generated-artifact folders are separate from the numbered evidence screenshots at the root of `docs/evidence/e2e`.

The F-01 suite exercises identity. Run `npx playwright test e2e/f-02.spec.ts` with the same isolated test setup to exercise selected F-02 publication/discovery flows. Registration remains F-03. The UI expiry cases simulate a 401 response; the actual eight-hour boundary is separately tested with the backend clock. Browser checks do not replace the full STS or teammate review.

## F-09 Instructor assignment

Apply migrations to the dedicated `regmeup_test` database and install the test guard as described in the root README. The F-09 E2E file creates unique Organizer and Instructor accounts and one event for each case, then removes only those test-owned rows. It does not need seeded accounts or `SEED_PASSWORD`; account passwords are test-only values created inside the test. It still requires `NODE_ENV=test`, `E2E_APP_DATABASE_URL`, `TEST_DATABASE_URL`, and `DATABASE_URL` equal to `TEST_DATABASE_URL` so the database guard can verify the isolated target.

From the repository root, with the test database variables configured:

```cmd
npx playwright test e2e/f-09.spec.ts
```

The five cases cover owner assignment/replacement/removal and persisted history, Instructor teaching-list/detail privacy, keyboard focus, and horizontal overflow at 320/390/1440px. A Playwright report does not replace API/DB race tests or teammate review.

Run `npx playwright test e2e/f-04.spec.ts` with `NODE_ENV=test`, `E2E_APP_DATABASE_URL`, `TEST_DATABASE_URL`, and `DATABASE_URL` set to the test URL. The suite checks the Organizer's My Events link, owner-only registration details, empty/error states, wrong-role and non-owner denial, and a mobile layout. It creates uniquely identified synthetic users and test rows after verifying the test database marker, then removes them. It uses a fixed test-only password and does not require `SEED_PASSWORD` or seed accounts.

## F10 UI selections

Build the client, then run `npx playwright test --config playwright.ui.config.ts`.
These tests render production React/CSS in Chromium and mock API data; they require no database or HTTP server. They also run in the default browser suite after the CI build. Responsive synthetic captures are written to `docs/evidence/final/automated-qa/f10-*.png`. Database-backed behavior remains covered by F04–F09 and integrated acceptance; run `npm run test:e2e:local` for that regression after changing owner navigation.
