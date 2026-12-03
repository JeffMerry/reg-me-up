# Automated candidate verification and version provenance

Updated 3 December 2026. Current release below; earlier C78 results remain historical checkpoints.

## Current main release

| Field | Result |
|---|---|
| Main | `614fc2d5f162424861d4fd1a0f5cfcbed7871e25`, [PR81](https://github.com/JeffMerry/reg-me-up/pull/81) |
| Review | JeffMerry APPROVED 2Dec17:10:06 UTC; merge 17:11:06 UTC |
| Run | [46932263482](https://github.com/JeffMerry/reg-me-up/actions/runs/46932263482) |
| Tests | Unit 93/93; integration 137/137; browser 112/112; typecheck/build/Docker PASS |
| Job IDs | test143643912329; deploy143645156146 |
| Migration / revision | regmeup-migrate-9cbjn SUCCESS; regmeup-00011-6gs, traffic 100% |
| Public smoke | /api/health, /api/ready, /api/events and / PASS |
| Manual UAT | [6 cases / 30 revised actions PASS](uat-case-pack.md) |
| Remaining | [UAT identity/final decision, cloud retention and submission artifacts](handoff.md) |

## C78: historical integrated QA checkpoint

| Field | Actual result |
|---|---|
| PR head | `ead682c7c77fcddbbbf14e59b543e474c7281efc` |
| Test merge actually checked out | `a5d92337a3c37254a34c17abd69916f8723b9449`, head merged with base `8cf53222d6a5fccec9476894f1d86209ba87eef4` |
| Run/job | [46893793650 /143504640561](https://github.com/JeffMerry/reg-me-up/actions/runs/46893793650/job/143504640561), SUCCESS on 2Dec2026 |
| Environment | GitHub Ubuntu24.04, Node22.23.4/npm10.9.9, disposable PostgreSQL17.11, managed Playwright Chromium |
| Unit |93 PASS in10 files |
| Integration |137 PASS in14 files, real guarded PostgreSQL/HTTP |
| Browser |112 PASS; no failed/skipped/flaky cases reported in the final summary |
| Other checks | Offline deployment tests, migration/seed/history checks, typecheck, UI/server build and Docker image build SUCCESS |
| Staging integration | PR78 merge `7d735ec5d4dad94481667e57c67cf75fac843cd8`,2Dec2026 14:13:39UTC; not a final main release |

Selected actual output from that job (ANSI styling removed; text/counts/times retained):

```text
2026-12-02T13:39:42.4530953Z HEAD is now at a5d9233 Merge ead682c7c77fcddbbbf14e59b543e474c7281efc into 8cf53222d6a5fccec9476894f1d86209ba87eef4
2026-12-02T13:39:42.4603901Z a5d92337a3c37254a34c17abd69916f8723b9449
2026-12-02T13:40:04.9058860Z Test Files 10 passed (10)
2026-12-02T13:40:04.9059585Z Tests 93 passed (93)
2026-12-02T13:40:37.6541276Z Test Files 14 passed (14)
2026-12-02T13:40:37.6541906Z Tests 137 passed (137)
2026-12-02T13:44:52.5335676Z 112 passed (1.6m)
```

## Commands actually represented by CI

The authoritative command sequence is [.github/workflows/ci-docker.yml](../../.github/workflows/ci-docker.yml). CI installs the committed lockfile, prepares separate application/test databases and a test marker, and uses synthetic credentials. Do not copy CI private values into evidence.

```text
npm ci
python3 -m unittest discover -s deploy/tests -p 'test_*.py'
npm run db:generate
npm run db:migrate
npm run db:seed
# Repeat migration/seed for the separate test DB, then install its guard.
npm run test:unit
npm run test:integration
npm run typecheck
NODE_ENV=production npm run build
npx playwright install --with-deps chromium
# E2E_APP_DATABASE_URL retains app identity; DATABASE_URL points to TEST_DATABASE_URL.
npx playwright test
docker build --tag regmeup-ci:<actual-workflow-sha> .
```

The comments summarize setup boundaries; see the workflow for its exact variable substitutions and test-guard command. They are not extra claimed executions. A browser reload is not a process restart, and neither proves cloud redeployment durability.

## Historical checkpoints and failures

| Version | Actual result / purpose | Relationship to C78 |
|---|---|---|
| F05 RED `4688652` to GREEN `6042373` | Expected persisted CANCELLED, received ACTIVE on RED; same intended transition passes after implementation. [Source and original results](../sprints/sprint-2/f-05-evidence.md) | Sprint2 TDD history, not a new failing access test |
| F08 RED `06fc198` to GREEN `27e10b9` | Working authenticated route/DB: cancelled4 instead of1 when grouping histories by registration; distinct-person grouping resolves it. [Actual retained output](../evidence/f08/red.log), [feature evidence](../sprints/sprint-3/f-08-evidence.md) | Sprint3 domain TDD; deliberate intermediate scaffold, not a production defect |
| PR77 `f9627bc`, CI 46616548381 |93 unit/137 integration/100 browser and Docker PASS; THN4 approved before merge | F08 baseline before F10 |
| PR78 `5c42de4`, CI 46638283363 |100 browser PASS/3 FAIL because promised3px solid focus CSS was absent; three integrated cases failed before lifecycle assertions | Resolved by including CSS in `cb53461`; do not call that failed run integrated PASS |
| PR78 `cb53461`, CI 46639836344 |93/137/103 plus Docker PASS | Pre-F10 plan-review checkpoint |
| PR78 `3037c87`, CI 46690416638 |93/137/112 plus Docker PASS | F10 implementation checkpoint; superseded for latest runtime by C78's focus fix |
| Developer terminal/agent attempts | Socket/seed-variable/date-fixture failures, user reruns and their exact limits retained in [QA register](../sprints/sprint-3/final-qa-uat.md) and F08 evidence | Neither hidden nor relabeled as CI/C78; local report did not embed an immutable SHA |

Main CI/deployment and scoped manual UAT are recorded above. Remaining evidence is listed in handoff.
