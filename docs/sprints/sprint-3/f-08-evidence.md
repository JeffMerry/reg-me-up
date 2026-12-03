# F08 — Owner report execution evidence

Current integration2Dec2026: [THN4 APPROVED6128768714](https://github.com/JeffMerry/reg-me-up/pull/77#pullrequestreview-6128768714) on1Dec09:49:57UTC reviewed headf9627bc after [CI46616548381](https://github.com/JeffMerry/reg-me-up/actions/runs/46616548381) passed93 unit/137 integration/100 browser plus build/Docker. PR77 merged as8cf5322. Later QA/F10 runtime headead682c passes93/137/112 in CI46893793650 and merges as7d735ec. [Final verification](../../final/verification.md) records exact identities. Implementation-review/CI/staging-pending statements below are historical local checkpoints; independent UAT and Final deployed durability remain incomplete.

1 December 2026, Asia/Bangkok. Owner JeffMerry; independent feature reviewer THN4. Refs [#72](https://github.com/JeffMerry/reg-me-up/issues/72), [PR #77](https://github.com/JeffMerry/reg-me-up/pull/77). These are developer-run local automated checks, not independent UAT or cloud acceptance.

## Review and source identity

THN4's [preimplementation review6128142964](https://github.com/JeffMerry/reg-me-up/pull/77#pullrequestreview-6128142964), submitted 1Dec2026 at09:07:35UTC, confirms the version0.2 clarification can be implemented. Review state is COMMENTED; final implementation approval is still required. Both requested documentation corrections are included: current Final plan link and historical D2 plan label.

- RED scaffold/test: `06fc198`. This intermediate read route deliberately retains the straightforward per-registration grouping before the distinct-person fix; it is not a released implementation or a discovered production defect.
- GREEN API/UI/tests: `27e10b92af63e57e5bbed7a711289395e78236de`.
- Bounded regression corrections: `dc0b50808563109963025fa8a18b3130348f6de0` (future publication fixture and dialog focus preservation).
- The RED-selected test was unchanged through GREEN. Additional assertions cover authorization, pagination, concurrent snapshots, real check-in, legacy history and process restart.

## Environment and commands

Windows; Node22.23.4, npm10.9.9, PostgreSQL17.11, Vitest5.1.0 and Playwright1.65.0 using installed Chrome. The existing native disposable database cluster was started on loopback port45442 because binding its old55442 port failed. Separate application/test database identities and the test marker were verified by `verifyTestDatabase` before fixture writes. Fixture accounts are synthetic UUIDs and cleanup is limited to suite-owned records. No production credentials, migrations, seed or reset were used for F08.

Use the [README guarded database setup](../../../README.md#integration-tests). Set `DATABASE_URL` to the isolated application DB, `TEST_DATABASE_URL` to its separate guarded test DB, `NODE_ENV=test`, and the documented synthetic test credentials. Do not replace them with production connections.

```text
npm exec --workspace server -- vitest run tests/integration/reports.test.ts -t "counts distinct people"
npm exec --workspace server -- vitest run tests/integration/reports.test.ts
npm run test:integration
npm run test:unit
npm run typecheck
npm run build
```

For browsers, set `E2E_APP_DATABASE_URL` to the separate application DB and `DATABASE_URL=TEST_DATABASE_URL`, with synthetic `SESSION_SECRET`/`SEED_PASSWORD`. The standard Playwright config starts API43170 and client43171. Local execution used the ignored `tmp/acceptance.playwright.config.ts`, which inherits that config, directs artifacts to `tmp`, and disables video; no test behavior or assertions are replaced.

```text
npx playwright test e2e/f-08.spec.ts --config tmp/acceptance.playwright.config.ts
npx playwright test --config tmp/acceptance.playwright.config.ts
```

## Actual RED and GREEN

The real authenticated API returned HTTP200 from functioning PostgreSQL fixtures. For P1 cancelled twice then active+attendance, P2 cancelled twice, P3 active, the selected assertion expected registered2/cancelled1/attended1 and received registered2/cancelled4/attended1. Vitest: one failed, four skipped; 1Dec2026 16:15:10 Bangkok. This was a counting failure, not a missing route, compilation error or unavailable database.

```text
- Expected cancelled: 1
+ Received cancelled: 4
Test Files 1 failed (1)
Tests 1 failed | 4 skipped (5)
```

Changing the SQL grouping from registration IDs to participant IDs made the same selected assertion pass. The first full F08 selection passed5/5 at16:15:59. The final expanded selection at16:20:47 passed9/9. [Retained RED](../../evidence/f08/red.log) and [final GREEN](../../evidence/f08/green.log) are original terminal output, not generated screenshots.

| AC / STS | Executable assertions | Local outcome |
|---|---|---|
| AC01 / T08-01 | `reports.test.ts`: distinct people and empty reports | Exact2/1/1 fixture, one person per row and0/0/0 empty PASS |
| AC02 / T08-02 | Repeated cancellation/re-registration; legacy attendance history | ACTIVE excludes cancelled; earliest persisted time; both legacy source attendance rows retained PASS |
| AC03 / T08-03 | Parameterized concurrent cancellation/check-in snapshot; real F07 check-in | Test-only Prisma query extension pauses after real owner SELECT; separately committed DB lifecycle writes complete before report aggregation resumes. Old response retains old rows/totals/attendance; fresh response sees new state. Actual PostgreSQL REPEATABLE READ, no replacement result/mock dataset PASS |
| AC04 / T08-04 | Anonymous, expired, Participant, assigned Instructor, other Organizer, missing/invalid ID, strict query, exact DTO and no-store |401/403/404/422, no event title leak for wrong owner, allowlists, original event/registration/assignment/attendance unchanged PASS |
| AC05 / T08-05 |21 tied names, repeated histories, out-of-range page and81-person legacy event |20+1 stable UUID tie ordering, no duplicate/missing participant, full-event totals preserved; capacity100 report returns81 people PASS |
| AC06 / T08-06 | New app instance and separate OS process, real check-in+reload, browser states/navigation | Persisted values recovered without reseed;12 browser selections PASS. Human assistive-technology/UAT and cloud redeploy remain untested here |

The snapshot barrier is confined to the test client's query extension; production exposes no pause, time override or reset endpoint. The server reads the owner event and grouped roster inside the same transaction. Counts precede pagination. SQL placeholders bind the event ID, limit and offset. The DTO exposes only the reviewed fields and formats persisted timestamps as UTC ISO milliseconds; the browser displays Asia/Bangkok.

## Regression and limitations

- Unit93/93; typecheck and production build PASS locally.
- Full integration initially failed10 cases: two lacked the existing synthetic seed-password setting; eight F03 fixtures had hardcoded1Dec2026 morning deadlines, already past at execution. Set the required synthetic environment and changed only those registration-test fixtures to future dates relative to execution. The next full integration run passed135/135 (14 files); this run included the first7 F08 tests. The two subsequently added F08 tests passed in the final9/9 selection; final candidate CI must report its own full count.
- Full browser regression initially passed97/99, including all12 F08 cases. F02 publication used the same expired date; F03's dialog focused Close again when a fresh detail object arrived, interrupting keyboard navigation. Updated the synthetic publication date and made initial focus depend on registration identity rather than each read result. Affected F02/F03/F05 suites then passed32/32. A deterministic delayed-response focus regression was added and passed1/1. Typecheck/build passed after the focus fix. Do not describe this local sequence as one clean100-test full run; candidate CI must verify its own complete head. [Initial browser output](../../evidence/f08/browser-regression.log), [affected retest](../../evidence/f08/browser-retest.log), [delayed focus](../../evidence/f08/focus-regression.log).
- CI trigger now includes `sprint/03-staging`, so PR77 receives the same existing checks as other integration branches. No deployment trigger or production setting changed.
- Legacy contradictory attendance is a synthetic data-quality scenario. Report reads preserve the anomaly instead of silently repairing it. If encountered in real data, record it as a verification defect for the relevant release.
- Pending: THN4 implementation review/approval, candidate CI and staging merge; #73 independent UAT/F10; #75 actual main deployment/redeploy durability; #74 final PDF/video/submission. These checks do not establish those outcomes.

## Actual browser captures

Captured by Playwright against the real local API/database; no generated image or fabricated terminal screen. Responsive screenshots were visually inspected for layout.

![F08 report at320px](../../evidence/f08/report-320.png)

![F08 report at390px](../../evidence/f08/report-390.png)

![F08 report at1440px](../../evidence/f08/report-1440.png)
