# Final integrated QA and UAT — Issue #73

Current status (3Dec2026): main614fc2d; release CI93/137/112, typecheck/build/Docker PASS; deployment PASS; manual UAT: 6/6 cases PASS (tested revision confirmation pending). [Latest records](../../final/README.md). Older dated checkpoints below retain their original versions.

Final reconciliation 2Dec2026: latest runtime head is ead682c (dialog focus fix), not3037c87. [CI 46893793650](https://github.com/JeffMerry/reg-me-up/actions/runs/46893793650/job/143504640561) passes 93 unit/137 integration/112 browser plus build/Docker on test mergea5d9233. [JeffMerry APPROVED6152288871](https://github.com/JeffMerry/reg-me-up/pull/78#pullrequestreview-6152288871) at 2Dec14:01:37UTC precedes staging merge 7d735ec at 14:13:39UTC. This supersedes earlier current-candidate/pending-review statements below; their historical results remain unchanged. Independent UAT remains NOT RUN despite Issue73 being closed. [Final matrix](../../final/traceability.md), [Product DoD](../../final/product-dod.md) and [handoff](../../final/handoff.md) carry remaining acceptance/release work.

Version 0.2 — 2 December 2026. Owner THN4; peer reviewer JeffMerry. This record separates historical local checks, current committed-candidate CI, and independent user acceptance. A result from a historical feature checkpoint is not automatically a result for the current integrated candidate.

In this dated record, “current candidate” and CI run #51 refer to the 2 December PR78 candidate `3037c87`; they are historical checkpoints, not the later main release. Use [Final verification](../../final/verification.md) for main614fc2d and its release CI/deployment, and the [UAT case pack](../../final/uat-case-pack.md) for the scoped 3 December manual results.

## Candidate and scope

| Item | Current record |
|---|---|
| Issue | [#73 Final QA: F07, F10 and integrated acceptance/UAT](https://github.com/JeffMerry/reg-me-up/issues/73) |
| Integration branch | `sprint/03-staging` |
| Working branch | `test/final-qa-f07-f10` |
| Starting candidate observed | Historical starting point: `8cf5322` — merge of PR #77 (F08 report) into staging |
| Current work | [PR #78](https://github.com/JeffMerry/reg-me-up/pull/78) APPROVED/MERGED; runtime head `ead682c7c77fcddbbbf14e59b543e474c7281efc`, staging merge `7d735ec5d4dad94481667e57c67cf75fac843cd8`. Docs #74 and release #75 remain open. |
| F07 source of truth | [F07 contract](f-07.md) and [F07 execution evidence](f-07-evidence.md) |
| F08 source of truth | [F08 contract](f-08.md) and [F08 execution evidence](f-08-evidence.md) |
| F10 source of truth | [Refinement plan](../f-10-ui-refinement.md), UI specification and this integrated review |

The integrated browser test uses generated synthetic Organizer/Participant accounts, a capacity-one event and a database guard that verifies distinct app/test databases plus the `regmeup_test_guard` marker before fixture writes. At 320/390/1440px it checks `register → cancel → re-register → check-in → report`, verifies the replacement registration ID and persisted actor/attendance linkage, and confirms the report counts one current attendee as one person. Duplicate POST must return the original attendance ID/time with HTTP200; the old CANCELLED registration returns409 without attendance. Reload verifies the saved timestamp. Each case attaches synthetic IDs, HTTP statuses and attendance to the Playwright report. Moving the isolated event's start into the current window is an explicit fixture transition, not evidence of elapsed real time or an F06 edit.

## Implemented changes

F-10 UI-01/UI-02 are implemented in the current candidate following [JeffMerry's plan review](https://github.com/JeffMerry/reg-me-up/pull/78#pullrequestreview-6130947218). My Events keeps the desktop table/mobile cards, plain status text and a Manage control for the existing five action destinations. My Registrations uses its original white-card layout at all sizes, with a ticket graphic on the right. The separate Organizer Event Registrations table now matches the My Events table header and row treatment. Earlier results below are retained as historical checkpoints.

### Historical CI checkpoint — before F10 implementation

[CI run #50](https://github.com/JeffMerry/reg-me-up/actions/runs/46639836344) for `cb53461ae695fabf7741e93b752902d6ed6edc18` completed SUCCESS. The connector independently confirms successful unit, PostgreSQL integration, typecheck/build, browser and Docker build steps in [job 142615784896](https://github.com/JeffMerry/reg-me-up/actions/runs/46639836344/job/142615784896). Reviewer recorded unit 93/93, integration 137/137, browser 103/103. This result covers the committed QA candidate before the UI changes, not the new implementation. It supersedes the earlier current-CI-pending statements for that candidate only.

### Current committed candidate — CI verification

[CI run #51](https://github.com/JeffMerry/reg-me-up/actions/runs/46690416638) for `3037c87389de74a5258cd7ef26f458c38e49e253` completed SUCCESS. JeffMerry's review records unit 93/93, integration 137/137, browser 112/112, typecheck/build and Docker build as passing. This is the current PR candidate and supersedes the earlier pending-CI statements below. Independent human UAT has not been performed and remains NOT RUN.

### F10 implementation verification — local focused checks

- Client/server build and typecheck PASS. Dedicated production-bundle browser selections in `e2e/f-10.spec.ts`: PASS9/9 on the local UI working tree. They cover320/390/1440px, long content, My Registrations cards with a right-side ticket, Organizer Event Registrations table header colors and mobile cards, Closed/Full/Seats available, registration status text, unchanged five action URLs, keyboard opening/Arrow/Home/End/Tab, Escape focus restoration, outside-click dismissal, last-row viewport bounds, registration dialog opening/closing and focus, and empty/error/retry states. Historical local browser discovery found111 tests in12 files; current CI run #51 executes and passes 112 browser tests.
- UI-only browser fixtures mock API responses and serve the built React/CSS assets through Playwright routing. They verify presentation and interactions, not persisted database behavior or independent UAT. Run `npm run build --workspace client` then `npx playwright test --config playwright.ui.config.ts` without a database or local HTTP server. The default full browser suite also discovers these cases.
- F04/F07/F08/F09 browser entry tests now open Manage before their existing action. Their database-backed regression assertions are retained.
- The agent environment could not start a local Docker-backed browser regression because access to the Docker Desktop Linux engine pipe was denied before database setup. The current candidate's full browser suite is verified by CI run #51 above; the local limitation is retained as environment history, not as a current CI blocker.
- Real Chromium renders using synthetic UI fixtures: [My Events320](../../evidence/final/automated-qa/f10-my-events-320.png), [390](../../evidence/final/automated-qa/f10-my-events-390.png), [1440](../../evidence/final/automated-qa/f10-my-events-1440.png); [My Registrations320](../../evidence/final/automated-qa/f10-my-registrations-320.png), [390](../../evidence/final/automated-qa/f10-my-registrations-390.png), [1440](../../evidence/final/automated-qa/f10-my-registrations-1440.png). Open-menu captures: [320](../../evidence/final/automated-qa/f10-actions-320.png), [390](../../evidence/final/automated-qa/f10-actions-390.png), [1440](../../evidence/final/automated-qa/f10-actions-1440.png).
- [Organizer Event Registrations table capture](../../evidence/final/automated-qa/f10-organizer-registrations-1440.png) confirms the dark gray header, white text, light row separators, and mobile list rendering using mocked UI data.
- Final implementation review and independent UAT remain pending. The plan review authorized implementation; JeffMerry's latest review requests these documentation corrections before a final implementation review. CI passing does not approve merge or close Issue #73.

- Added `e2e/final-acceptance.spec.ts` for the complete cross-feature lifecycle. It creates only per-test rows and removes those rows in foreign-key order after verifying the guarded database.
- Added a shared `:focus-visible` outline to `client/src/styles.css` (3px, theme primary color, 3px offset, white on the dark header), and disabled skeleton pulse animation when reduced motion is requested.
- Replaced the F07 delayed-logout test's two-animation-frame wait with a test-only fetch completion signal scheduled after the awaiting component callback. Existing assertions still require401, the public URL and no saved attendance. Production code has no test hook.
- Included browser specs and Playwright configuration in `npm run typecheck` through `e2e/tsconfig.json`. Previously workspace typechecks excluded these files.
- Updated the F10 plan to link it to Issue #73 and reflect that the cross-feature pass has started.

## Actual checks in this workspace

| Check | Exact command / candidate | Outcome |
|---|---|---|
| Client/server typecheck | `npm run typecheck` on the historical pre-F10 worktree based on `8cf5322` | PASS; current committed candidate also passes CI run #51 |
| Production build | `npm run build` on the historical pre-F10 worktree based on `8cf5322` | PASS; current committed candidate also passes CI run #51 |
| Unit suite | Historical `npm run test:unit` attempt on the pre-F10 local worktree; original output in [unit.log](../../evidence/final/automated-qa/unit.log) | 87/93 passed; 6 tests failed while connecting to loopback because the execution environment returned `EACCES` for local HTTP sockets. Health (2), frontend-serving (1), auth-guards (3). The same error occurs in a minimal `node:net` server/client probe with no project code. Assertions were not removed or skipped. |
| User terminal unit retest | Historical user-supplied terminal screenshot of `npm run test:unit`, Vitest5.1.0, start17:20:48, duration4.67s | PASS —93/93 tests in10/10 files, including all 6 previously blocked cases. Screenshot supplied in this conversation; no raw terminal log or immutable tested SHA is displayed. Workspace HEAD observed after receipt was `8cf53222d6a5fccec9476894f1d86209ba87eef4` plus then-uncommitted changes; do not infer that the screenshot proves a committed release or CI result. |
| User terminal integration attempt | Supplied output of `npm run test:integration`, start17:21:59, duration8.49s | SETUP FAILED —14 suites failed,137 cases skipped.13 suites explicitly reject missing app/test URLs; attendance-migration attempted default pg authentication and returned a missing-password SASL error. No feature test passed or failed its behavioral assertion in this attempt. |
| Full integration suite — user terminal | Historical supplied output of `npm run test:integration:local`, start17:24:23, duration64.69s | PASS —137/137 tests in14/14 files, including F0720, F089, F0513, F0617, F0911 and Sprint2 acceptance13. Compose healthy;6 migrations present with none pending; synthetic fixtures and guard present. No immutable tested SHA appears in output; the result is a historical local worktree run, not current PR CI. |
| Playwright / integrated acceptance — user terminal | Historical user report and independently parsed local HTML report | PASS —103/103 expected,0 unexpected/flaky/skipped in11 files. Start1Dec2026 17:27:51.449 Asia/Bangkok (10:27:51.449UTC), duration164179.305ms. F0714/14, F0812/12, Final journey3/3. No run errors; `.last-run.json` passed with empty failedTests. [Retained summary](../../evidence/final/automated-qa/browser-summary.json). No immutable tested SHA embedded; this is a historical local worktree result, not PR CI. |
| Playwright test discovery | `npx playwright test e2e/f-07.spec.ts e2e/final-acceptance.spec.ts --list --reporter=list` | PASS — 14 F07 plus 3 integrated cases discovered. This checks loading only. |
| Full browser discovery | `npx playwright test --list --reporter=list` | PASS —103 cases in11 files load successfully. No actual browser execution implied. |
| F07 historical selected checks | See `f-07-evidence.md` | Prior local feature results are tied to their recorded source identity and do not establish current-candidate integrated acceptance. |
| F08 historical selected checks | See `f-08-evidence.md` | Prior local feature results are tied to their recorded source identity and do not establish current-candidate integrated acceptance. |

Current committed candidate `3037c87` passes [CI run #51](https://github.com/JeffMerry/reg-me-up/actions/runs/46690416638): unit 93/93, integration 137/137, browser 112/112, typecheck/build and Docker build. Local focused F10 browser checks pass9/9 and local typecheck/build pass. Earlier terminal results below remain historical checkpoints with their provenance and are not substituted for this CI result. Independent human UAT and cloud durability verification remain outstanding.

### Historical local browser checkpoint — before F10 implementation

The generated HTML report's embedded `report.json` was decoded to verify the totals above. Final journey3/3 PASS at 320/390/1440px: duplicate POST200 preserves attendance ID/time, cancelled old-ID409, DB actor/registration linkage, report1 registered/0 cancelled/1 attended and matching saved time after reload. F07's amended delayed-logout callback case passes within14/14.

Curated captures from this run: [320px](../../evidence/final/automated-qa/final-report-320.png), [390px](../../evidence/final/automated-qa/final-report-390.png), [1440px](../../evidence/final/automated-qa/final-report-1440.png). Agent visual inspection of320px/1440px found readable stacked/desktop summaries, visible controls and participant/time content without clipping in these views. This is representative visual review, not independent human keyboard or screen-reader UAT.

This historical local checkpoint records the pre-F10 browser run. The current integrated candidate's automated results are established by CI run #51; independent human review/UAT and cloud durability remain separate gates.

### Unit failure diagnosis and actual previous CI

The failure occurs at `fetch` connecting to the local listener, before the response/status assertions run. A standalone `node:net` listener followed by `net.connect` reproduces `TCP connect: EACCES`. The available host toolchain is Node24.14.0/npm11.9.0, whereas the repository/CI pins Node22.23.4/npm10.9.9. Local output must disclose both differences; this does not establish that the Node version caused the socket denial.

The user's subsequent terminal screenshot shows93/93 unit tests passing, including health, frontend-serving and auth-guards. This resolves the observed unit failures in that terminal without changes to those tests or application logic. The agent's socket restriction remains relevant to API/DB/browser execution here; those results are not established by the unit screenshot.

The following user integration attempt confirms the process did not receive its required database variables. The existing `scripts/test-integration-local.ps1` already prepares the local Compose test database, seed and guard; it is now exposed as `npm run test:integration:local` for Windows. Plain `test:integration` remains the prepared-environment/CI command. Attendance-migration now rejects missing URLs before creating a pg client, matching the other suites and preventing the misleading default-credential SASL error. The live-identity/marker guard is unchanged; no `.env` fallback or test skip was added.

GitHub confirms [workflow46616548381](https://github.com/JeffMerry/reg-me-up/actions/runs/46616548381), PR77 head `f9627bc11cf5e288ae0b974b9a3f25edf9928931`, completed SUCCESS. Its `test-and-docker` job 142535025353 explicitly reports Unit tests, PostgreSQL integration tests, Typecheck and build, Browser tests and Docker build as SUCCESS. This is evidence for the pre-change F08 candidate only. At that checkpoint, later changes still required their own CI; the current candidate's result is recorded above. There is no demonstrated failing unit assertion to fix in application code; weakening or skipping socket-based tests would hide the environment problem.

To complete execution outside this restricted tool environment, use the pinned toolchain and the README's distinct disposable app/test databases and marker. Run `npm run test:unit`, `npm run test:integration`, `npm run typecheck`, `npm run build`, then the documented Playwright environment and `npx playwright test`. Preserve the tested SHA/worktree changes and actual outcomes. Existing CI already provisions distinct databases, installs the guard, seeds synthetic accounts, runs every suite and includes `sprint/03-staging` PRs; no bypass was added.

## F07 and existing acceptance audit

This is a source/coverage audit, not a new PASS result. `check-ins.test.ts` already covers all eight contracted F07 areas; rewriting the implementation would duplicate accepted work. The actual missing items were current-candidate execution, a complete lifecycle browser journey, stronger delayed-callback synchronization, independent human checks and cloud durability under #75.

| Contract area | Existing executable evidence / retained assertions | Action for #73 |
|---|---|---|
| F07 AC01/03 | Persisted registration/actor/time, same-ID lock waiters return201/200, repeat after end returns original, one row only | Added cross-feature duplicate POST/DB/reload evidence in integrated browser case |
| F07 AC02/04 | Six boundary offsets; actual lock waits crossing start/end; cancelled old ID, wrong-event/missing IDs, strict body/query denial | Retain API tests; added old CANCELLED ID409 after real re-registration in integrated case |
| F07 AC05 | Anonymous/Participant/assigned Instructor/non-owner/expiry/CSRF/Origin matrix and safe DTOs | Retain existing API/browser assertions; candidate rerun blocked locally |
| F07 AC06/07 | Cancel/edit/check-in ordering, deferred commit rollback, lock timeout, new process retrieval, tied pagination and additive migration | Retain existing real PostgreSQL assertions; cloud redeploy belongs to #75 |
| F07 AC08 | Success/confirm/unknown outcome/read failure/expiry/pending/keyboard/responsive; late logout callback | Improved callback synchronization; 14-case suite remains discoverable |
| F05 AC/cutoff/seat race | `cancellation.test.ts`: start−1/0/+1, repeat cancellation, old-ID safety, observed cancel/register lock ordering, rollback and restart | Existing cases already present, including work that older D2 audit called pending; rerun instead of creating duplicate policy/tests |
| F06 AC/deadline/capacity/version | `event-management.test.ts`: deadline−1/0/+1, capacity below ACTIVE, legacy omission, stale/no-op revision, denied no-write, concurrency and rollback | Existing cases retained; no deadline/capacity/version behavior changed |
| F09 AC/history/schedule/access | `instructor.test.ts` plus `sprint2-acceptance.test.ts`: assign/replace/remove history, expiry/read-only access, schedule adjacency/overlap, real cross-event races, remove boundary and rollback | Existing final-gap cases retained; no duplicated feature implementation |
| F08 AC01–06 | `reports.test.ts`/`f-08.spec.ts`: distinct people, repeated histories, snapshot barriers, full access matrix, pagination, restart and UI states | Added actual lifecycle and same-attendance report timestamp at three widths; separate API suite still required |

## F10 screen and state inventory

All entries below were inspected in source. No current screenshots, physical keyboard check or screen-reader execution is claimed. Existing feature browser suites remain responsible for their required loading, empty, error, authorization and unknown-outcome behavior. Shared refinements apply across all of these routes.

| Screen / features | Route | States and review focus | Existing browser coverage |
|---|---|---|---|
| Login / F01 | `/login` | Validation, pending, credentials error, expiry, return path; visible input labels and show-password control | `f-01.spec.ts` |
| Discovery / F02 | `/events` | Loading skeleton, empty, read error/retry, long titles, seats/full/closed | `f-02.spec.ts` |
| Event detail / F02/03/06 | `/events/:id` | Available/full/closed/registered, role denial, checking own status, uncertain write, Bangkok times | `f-02.spec.ts`, `f-03.spec.ts`, `f-06.spec.ts` |
| Own registration / F03/05 | `/my-registrations`, `?registrationId=:id` | Loading/empty/error, ACTIVE/CANCELLED, confirm/pending, modal focus trap/Escape/restore, history/reconciliation | `f-03.spec.ts`, `f-05.spec.ts` |
| Organizer events / F02/04 | `/organizer/events` | Empty/error/loading, own events only, desktop table/mobile cards, management actions | `f-02.spec.ts`, `f-04.spec.ts` |
| Publication / F02 | `/organizer/events/new` | Required/invalid fields, first-invalid focus, pending, unknown publication, dirty cancel | `f-02.spec.ts` |
| Private registrations / F04 | `/organizer/events/:id/registrations` | Authorization before metadata, totals vs page rows, empty/error, desktop table/mobile list | `f-04.spec.ts` |
| Edit / F06 | `/organizer/events/:id/edit` | Validation/dirty/pending, started/stale/reload-required, deadline/legacy capacity readability | `f-06.spec.ts` |
| Instructor management / F09 | `/organizer/events/:id/instructor` | Directory empty/error/pagination, labeled selector, assignment history, confirm/pending/version conflict | `f-09.spec.ts`, `sprint2-acceptance.spec.ts` |
| Teaching / F09 | `/my-teaching`, `/my-teaching/:id` | INSTRUCTOR role, empty/error, current assignments only, safe detail/unassigned denial | `f-09.spec.ts` |
| Check-in / F07 | `/organizer/events/:id/check-ins` | Window/empty/error/pending/success/uncertain/private clearing; confirm/focus and saved timestamp | `f-07.spec.ts` |
| Report / F08 | `/organizer/events/:id/report` | Whole-event people totals, empty/error/denial/expiry/pagination, persisted attendance timestamps | `f-08.spec.ts` |
| Shared navigation / all | Header and protected routes | Role links, mobile menu/Escape, focus, session loading, Access Denied/Not Found | `f-01.spec.ts` and feature denial cases |

Source inspection finds the shared orange/neutral palette, rounded white panels, bold headings, Bangkok time labels and inline status/error feedback across features. F10 adds consistent focus outlines and reduced-motion skeletons. Full visual consistency, readability, long-content and screen-reader findings require actual rendered review; they remain PENDING rather than inferred from classes.

## NFR mapping to existing SRS targets

| SRS target | Measurable assertion / source | Current candidate disposition |
|---|---|---|
| NFR01 access | Every tested anonymous/wrong-role/wrong-owner protected operation denies without private fields; feature API matrices including F07/F08/F09 | Automated candidate checks pass in CI run #51; independent UAT remains separate |
| NFR02 persistence | Same registration/attendance IDs and status after app process restart without reseed | Automated process/reload checks pass in CI run #51; cloud durability #75 remains pending |
| NFR03 race integrity | Two last-seat contenders yield one success; same-pair count1; cancellation/capacity updates preserve counts | PostgreSQL lock tests pass in CI run #51 |
| NFR04 credentials/session | Password hashes, no plaintext in captured responses/logs, logout replay denied, exact eight-hour expiry | `auth.test.ts` passes in CI run #51 |
| NFR05 reproducibility | README setup, migrations/seed/build/tests with synthetic data; Docker/CI | Current candidate CI run #51 passes unit, integration, browser, typecheck/build and Docker build; local host version difference remains disclosed for historical local runs |
| NFR06 usability | Required screen states; keyboard/modal/focus; no page overflow at 1440/390/320 | Automated keyboard/responsive checks and rendered screenshots pass in the 2 December candidate; scoped screenshot review is recorded in FINAL-UAT-05; full keyboard sequence and screen-reader review remain pending |
| NFR07 Instructor | Assignment retrieval after restart and denial for anonymous/wrong-role/unassigned without private data | `instructor.test.ts`, `sprint2-acceptance.test.ts` and browser checks pass in CI run #51 |

The SRS defines no agreed latency/load SLA. No performance number or coverage percentage is invented for this issue.

## Integrated acceptance matrix

| Area | Evidence required on the reviewed candidate | Status |
|---|---|---|
| F07 AC01–08 | Focused API/DB, migration and browser assertions mapped to `f-07-evidence.md`; current PR/CI identity | Current candidate checks pass in release CI; scoped manual check-in UAT is recorded in FINAL-UAT-02; tested UAT version remains pending |
| F08 AC01–06 | Distinct-person counts, transaction snapshot, access/DTO, pagination and browser results from `f-08-evidence.md`; current PR/CI identity | Current candidate checks pass in release CI; scoped manual report UAT is recorded in FINAL-UAT-03; tested UAT version remains pending |
| Core cross-feature flow | `npx playwright test e2e/final-acceptance.spec.ts` with documented guarded DB configuration | Browser CI passes as part of the release run; manual cases are scoped separately and do not replace database-level checks |
| F05 cancellation cutoff and seat return | Existing `server/tests/integration/cancellation.test.ts` and `e2e/f-05.spec.ts`; cancellation then new registration ID | Current candidate checks pass in CI run #51 |
| F06 deadline/capacity/version/no-write | Existing `server/tests/integration/event-management.test.ts`, owner-edit browser cases and registration regression | Current candidate checks pass in CI run #51 |
| F09 assignment/history/schedule/access | Existing F09 API/migration/browser cases on current candidate | Current candidate checks pass in CI run #51 |
| F10 consistency and accessibility | Screen inventory against UI spec; shared type, spacing, color, feedback, responsive, labels and keyboard-focus review; inspect actual screenshots at 320/390/1440 | Automated checks/screenshots pass in CI/local focused runs; scoped screenshot-based UI review is in FINAL-UAT-05; full keyboard sequence, screen-reader review and tested-version confirmation remain pending |
| Regression F01–F09 | `npm run test:unit`, `npm run test:integration`, `npx playwright test` and candidate CI | Current candidate CI run #51 passes unit 93/93, integration 137/137 and browser 112/112; typecheck/build/Docker build pass |
| NFR targets | Compare actual SRS NFR measures and access checks to their existing targets; attach measured output | Existing defined assertions are exercised by CI run #51; no new threshold invented |

## Independent UAT record

Scoped independent manual UAT has now been recorded in the [Final UAT case pack](../../final/uat-case-pack.md): six cases and 30 screenshot-supported actions against the deployed product URL. The execution SHA/revision and final independent release decision remain pending, so do not infer the tested version from current main. The broader checklist below records additional coverage expectations; it does not invent historical Lab6 outcomes or imply that omitted checks were performed.

| Field | Recorded value / remaining detail |
|---|---|
| Independent testers / case allocation | Kawinpop Churari (softkoi): FINAL-UAT-01–03; Benjamin Garforth: FINAL-UAT-04–06; see the [execution pack](../../final/uat-case-pack.md) |
| Date and timezone | Case timestamps are recorded where visible; several execution times remain unrecorded |
| Candidate branch, commit SHA and deployed URL/build | Product URL and current release checkpoint are recorded; exact UAT SHA/revision remains pending confirmation |
| Browser/device, viewport and assistive technology | Chrome Incognito recorded; OS/browser versions and assistive technology not recorded; case-specific viewport details are in the execution pack |
| Test case IDs / test data IDs | FINAL-UAT-01–06; synthetic aliases and visible record IDs are listed per case |
| Steps and expected result | See each case in the execution pack; only actions supported by supplied evidence are claimed |
| Actual result / PASS, FAIL, BLOCKED | 6 cases / 30 screenshot-supported actions PASS within their stated scope |
| Accessibility findings | FINAL-UAT-05 records visible focus and screenshot readability; keyboard sequence, dialog focus behavior and screen-reader announcements were not checked |
| Defect IDs, severity and accepted disposition | No new product defect is recorded in the scoped cases; prior QA-73 items remain in the defect register |
| Retest tester/date/candidate SHA | No defect-fix retest supplied; final decision and exact tested revision remain pending |

### UAT scenario checklist

1. Participant registers for an available event, cancels before its start, then registers again. Verify the old history stays CANCELLED and the new ACTIVE row has a different registration ID.
2. Organizer opens Check-in for the owned event, confirms the current ACTIVE registration, reloads, and verifies the saved timestamp and actor-backed persisted row.
3. Organizer opens the report. Verify one current participant is counted once as Registered and Attended, and is not counted as Cancelled while an ACTIVE registration exists.
4. Try the corresponding protected screens as anonymous, Participant, assigned Instructor and a different Organizer. Verify role/ownership denial and that private data is not shown.
5. On representative screens at 320px, 390px and desktop width, complete keyboard-only navigation. Check focus visibility, controls, loading/empty/error feedback, long content and responsive layout. Use an actual screen reader for the accessibility check and record its name/version.
6. Re-run relevant F05/F06/F09 critical paths on the same candidate, including cutoff/denial, capacity/version/no-write and Instructor assignment/history/schedule/access behavior.

## Defect register and remaining gates

| ID / severity | Finding / impact | Disposition | Fix / retest |
|---|---|---|---|
| QA-73-01 / minor usability | Shared CSS lacked an explicit keyboard focus indicator and reduced-motion override for skeletons. | Fix committed in current candidate; CI and keyboard/responsive assertions pass. Final peer review and independent acceptance pending. | Current CI run #51 passes; screenshots retained. Independent retest remains pending. |
| QA-73-02 / acceptance gate | Scoped independent UAT is recorded in FINAL-UAT-01–06; physical keyboard-sequence and screen-reader checks, tested SHA/revision and final release decision are not recorded. | Open gate for omitted checks and final acceptance; no product severity assigned before an actual finding. | Record the actual UAT candidate and tester's final decision; perform any required keyboard/screen-reader checks separately. |
| QA-73-03 / environment blocker | Agent environment denied Docker pipe access during local database-backed rerun. | Local limitation documented; current committed candidate verified by CI run #51. | CI run #51 passes; no product or test assertion was weakened. |
| QA-73-04 / test robustness | F07 late-logout test waited two animation frames without explicitly synchronizing completion of the delayed fetch callback. | Synchronization fix committed in current candidate and covered by CI; independent acceptance remains separate. | CI run #51 browser suite passes 112/112, including F07; independent acceptance pending. |

Close Issue #73 only after the integrated candidate has actual AC/STS results, critical accepted fixes have independent retests, JeffMerry has reviewed/approved the implementation, required CI passes, and remaining blockers are listed. This file is not a peer review, staging merge, cloud deployment or UAT receipt.

## Commit history and evidence provenance

The work was committed atomically on the existing Issue #73 branch and is included in current candidate `3037c87389de74a5258cd7ef26f458c38e49e253`:

1. `087a645` — `feat(f10): refine organizer and registration UI`.
2. `cb4b0be` — `test(final): cover UI and acceptance flows`.
3. `3037c87` — `docs(qa): record final acceptance evidence`.

Older terminal logs and the 103-case browser report above are retained as historical local checkpoints; they have no immutable tested SHA in their original output. CI run #51 is the 2 December PR78 result; the later main release result is recorded in Final verification. Only the curated screenshots in `docs/evidence/final/automated-qa/` and selected F07/F09 evidence are report artifacts; generated Playwright artifact/report directories are not part of the curated evidence set. The scoped UAT and its remaining acceptance/release gates are tracked in the Final package.
