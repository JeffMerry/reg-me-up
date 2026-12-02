# Reproduction summary and release handoff

2 December 2026. Procedure for the reviewed source; this document does not execute a deployment. Detailed commands remain in [root README](../../../README.md), [browser README](../../../e2e/README.md), [deployment guide](../../labs/lab-05/deployment.md), [.github/workflows/deploy.yml](../../../.github/workflows/deploy.yml) and [deploy/deploy.sh](../../../deploy/deploy.sh).

## Toolchain and configuration

Node22.23.4/npm10.9.9, PostgreSQL17.11, npm workspaces/committed lockfile, Prisma7.10.1, Docker Linux engine/Compose and Playwright Chromium. Exact library versions are in package manifests/lockfile and [dependency baseline](../../dependency-versions.md), not guessed from installed PATH. CI uses Ubuntu24.04. Windows local helpers invoke PowerShell; Unix CI uses the explicit prepared-environment commands.

| Name | Purpose / safe example |
|---|---|
| `NODE_ENV` | development/test/production; use test for guarded synthetic verification |
| `DATABASE_URL` | Private runtime application connection. Local placeholder `postgresql://USER:PASSWORD@127.0.0.1:PORT/regmeup_dev` |
| `TEST_DATABASE_URL` | Separate disposable database on the same verified server, ending in `/regmeup_test`; requires live identity and guard checks |
| `SESSION_SECRET` | Private random value at least32 characters; use a separate synthetic value in tests |
| `APP_ORIGIN` | Exact origin: dev `http://localhost:5173`; browser `http://127.0.0.1:43171`; deployed HTTPS origin |
| `PORT`, `FRONTEND_DIR` | API local3000; browser43170; container runtime port and `/app/client/dist` |
| `TRUST_PROXY_HOPS` | Production1 only for the documented single trusted HTTPS proxy; not arbitrary client-controlled trust |
| `ALLOW_SYNTHETIC_SEED`, `SEED_PASSWORD` | Explicit non-production synthetic fixture provisioning; never run a general seed/reset against production |
| `E2E_APP_DATABASE_URL` | Retain separate application identity while browser app points `DATABASE_URL` at guarded test DB |
| `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` | Optional installed Chromium-compatible executable; otherwise install managed Chromium |
| `DEMO_PARTICIPANT_PASSWORD`, `DEMO_ORGANIZER_PASSWORD`, `DEMO_INSTRUCTOR_PASSWORD` | Only for the explicitly guarded demo provisioning flow; all three are required and privately supplied under the current README rules. No actual values belong in the report |

The example connection string contains placeholders, not a usable account. Provide graders safe accounts through the private course handoff or documented local seed. Never include actual passwords/cookies/tokens/database URLs in PDF/Git/screenshots.

## Local preparation and checks

Record `git rev-parse HEAD` and `git status --short`. Select the source intended for assessment and use the pinned versions before installation:

```text
node --version
npm --version
npm ci
docker compose up -d --wait
docker compose port postgres 5432
```

Before generating Prisma or running a migration, create the private server configuration if it does not already exist. The following PowerShell command preserves an existing configuration:

```powershell
if (-not (Test-Path -LiteralPath server/.env)) { Copy-Item -LiteralPath server/.env.example -Destination server/.env }
```

Review `server/.env` privately before proceeding: `DATABASE_URL` must identify the intended local application database `regmeup_dev`, and `TEST_DATABASE_URL` its separate disposable `regmeup_test` database, using the actual Compose port reported above. Replace placeholder runtime settings following the README. Check that inherited process environment variables do not override these with a different target; do not print credentials into logs or evidence. Stop and correct any mismatch before `db:migrate`, because migration operates on the configured database. Do not substitute production connections for this local setup.

Only after that configuration check, run:

```text
npm run db:generate
npm run db:migrate
npm run typecheck
npm run build
npm run test:unit
```

Prepare guarded local test fixtures using the current helper rather than loading arbitrary runtime credentials:

```text
npm run test:integration:local
npx playwright install chromium
npm run test:e2e:local
```

Those Windows helpers prepare only the repository's Compose test database, install its guard, set synthetic test environment values, run the suite and restore prior values. They preserve the Docker volume. Plain `npm run test:integration` and `npx playwright test` require the already-prepared two-database environment. API43170/client43171 must be free; helpers do not skip required tests on setup failure.

Presentation-only F10 selections use the real built React/CSS and mocked APIs, without a DB or HTTP server:

```text
npm run build --workspace client
npx playwright test --config playwright.ui.config.ts
```

They are9 presentation tests, not a substitute for the real-DB Final journey or independent UAT. Repeating migrations must preserve existing rows/applied migration checksums. Never use `prisma migrate reset`, automatic startup seeding or production-volume deletion for verification.

## Main release and actual pipeline operation: #75

1. THN4 records candidate scope, outstanding UAT/defects and exact staging source after reviewed docs. Open `sprint/03-staging` to `main`; JeffMerry reviews and required CI must pass.
2. Merge only the reviewed release. `.github/workflows/deploy.yml` triggers on main pushes and calls the existing CI workflow before build/deploy. Deployment variables/secrets and GCP IAM are configured privately, using `deploy/config.env.example` as the names reference.
3. Record main SHA, run/job, image digest, migration result, Cloud Run revision/traffic/URL. The workflow also supports an explicit existing full-SHA image tag for controlled redeploy; an old image/tag is not automatically the assessed Final version.
4. Perform actual deployed positive/negative role/owner/boundary workflows and compare saved registration/cancellation/assignment/attendance/report IDs before and after a real restart/redeploy without reseed/reset. Fill [handoff](handoff.md).
5. Supply results to #74. A health/ready response or page refresh alone does not satisfy retained-data acceptance. Any functional fix changes the assessed identity and requires review, retest, redeploy and refreshed report evidence.

No pipeline operation was triggered by this documentation task. Production settings and applied migration files are unchanged. Keep the final repository/deployment available for the announced grading period.
