# Setup and release handoff

Toolchain: Node22.23.4 / npm10.9.9, PostgreSQL17.11, Prisma7.10.1, Docker Linux engine/Compose and Playwright Chromium. Full procedure: [README on main](https://github.com/JeffMerry/reg-me-up/blob/main/README.md).

## Local setup

| Step | Command / action | Check |
|---|---|---|
| Source/toolchain | `git rev-parse HEAD`; `git status --short`; `node --version`; `npm --version` | Record source and pinned versions |
| Dependencies / DB | `npm ci`; `docker compose up -d --wait`; `docker compose port postgres 5432` | Use actual Compose port |
| Private config | `if (-not (Test-Path -LiteralPath server/.env)) { Copy-Item -LiteralPath server/.env.example -Destination server/.env }` | Preserve an existing .env; app `regmeup_dev` and test `regmeup_test` must be separate |
| Prisma | `npm run db:generate`; `npm run db:migrate` | Verify local target before migration |
| Build/unit | `npm run typecheck`; `npm run build`; `npm run test:unit` | All pass |
| Local synthetic seed | Set ALLOW_SYNTHETIC_SEED=1 and a private SEED_PASSWORD; npm run db:seed; clear both after use | Local regmeup_dev only; existing accounts unchanged |
| Run locally | npm run dev:server and npm run dev:client in separate terminals | API3000 / frontend5173 |
| Run app in Docker | docker compose --profile app up --build -d --wait | App5173; migration runs before startup; volume retained |
| Integration/browser | `npm run test:integration:local`; `npx playwright install chromium`; `npm run test:e2e:local` | Helpers prepare guarded fixtures; ports43170/43171 free |
| UI-only F10 | `npm run build --workspace client`; `npx playwright test --config playwright.ui.config.ts` | 9 mocked-API presentation tests |

## Configuration

| Name | Purpose |
|---|---|
| DATABASE_URL / TEST_DATABASE_URL | Private, separate runtime/test databases; check live identity and marker |
| SESSION_SECRET / APP_ORIGIN | Secret at least32 characters; exact local or deployed origin |
| NODE_ENV / PORT / FRONTEND_DIR | Runtime mode, API/container port and built client location |
| TRUST_PROXY_HOPS | Production1 for the configured trusted proxy |
| ALLOW_SYNTHETIC_SEED / SEED_PASSWORD | Explicit non-production synthetic data only |
| E2E_APP_DATABASE_URL | Preserve application identity while browser app uses the guarded test DB |
| Demo passwords | Supply the three role-account passwords privately, as required by README |

Keep passwords/cookies/connection values outside Git and report evidence. Do not reset/reseed production for verification.

## Current release

[PR81](https://github.com/JeffMerry/reg-me-up/pull/81) → main `614fc2d5f162424861d4fd1a0f5cfcbed7871e25` → [run 46932263482](https://github.com/JeffMerry/reg-me-up/actions/runs/46932263482) → `regmeup-00011-6gs` (100% traffic). CI, migration, deployment and public smoke passed. Image digest and operation details: [handoff](handoff.md).

Remaining: cloud before/after retention, tested UAT version/final decision and delivery artifacts. A later docs-only release keeps the original UAT identity in the report.

Sources: [workflow](https://github.com/JeffMerry/reg-me-up/blob/main/.github/workflows/deploy.yml), [deploy script](https://github.com/JeffMerry/reg-me-up/blob/main/deploy/deploy.sh), [browser guide](https://github.com/JeffMerry/reg-me-up/blob/main/e2e/README.md).

## Deployment procedure

1. Review the bounded PR and merge the approved source into main after required CI passes.
2. Deploy demo runs CI, image build/push, migration, Cloud Run deployment and public smoke.
3. Record main SHA, run, digest, migration result and revision/traffic.
4. Compare the same saved record IDs before/after the real redeploy; keep the UAT version separate from a later docs-only release.
