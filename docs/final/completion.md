# Integrated feature completion

Current status (3Dec2026): main614fc2d; release CI93/137/112, typecheck/build/Docker PASS; deployment PASS; manual UAT: 6/6 cases PASS (tested revision confirmation pending). [Latest records](README.md). Older dated checkpoints below retain their original versions.

2 December 2026. Candidate identities and result convention are in the [package index](README.md) and [verification](verification.md). IMPLEMENTED / AUTOMATED PASS means the named automated selections passed on C78; it does not mean independent UAT, final main release or cloud acceptance passed. All required features remain listed.

| Feature / sprint | Implemented behavior and source | Executable evidence in C78 | Acceptance still required |
|---|---|---|---|
| F01 / 1 | Session identity/login/logout, CSRF and backend role guards; `server/src/auth.ts`, `client/src/main.tsx` | `auth.test.ts`, unit guard/config tests, `e2e/f-01.spec.ts` | UAT-04 scoped PASS; final decision pending |
| F02 / 1 + Lab7 | Publish integer capacity1-60; public list/detail and owner list; `events.ts`, `EventViews.tsx` | `events.test.ts`, `events-validation.test.ts`, `f-02.spec.ts`; invalid61 no-insert, legacy capacities preserved | Final deployed publication1/60 and backend61 rejection |
| F03 / 1 | Participant registration/own retrieval; duplicate-before-full, event locking and unique ACTIVE pair | `events.test.ts`, `f-03.spec.ts`; real last-seat/duplicate races, new-process retrieval | Final deployed workflow and redeploy record retention |
| F04 / 1 | Authorized owner roster, full-event totals and pagination | `events.test.ts`, `f-04.spec.ts`; wrong-role/non-owner denial | Final deployed owner/access demonstration |
| F05 / 2 | Own pre-start cancellation, retained history/seat return, repeat no-op/new-ID re-registration | `cancellation.test.ts`, `sprint2-acceptance.test.ts`, `f-05.spec.ts`, Final journey | UAT-01/06 PASS; cloud lifecycle retention pending |
| F06 / 2 | Owner partial edit/deadline/capacity/version; explicit1-60/ACTIVE guard; omitted legacy preservation; schedule mutex before event lock | `event-management.test.ts`, `instructor.test.ts`, `sprint2-acceptance.test.ts`, `f-06.spec.ts` | UAT-06 capacity PASS; boundary/conflict assertions remain in automated tests |
| F07 / 3 | Owner ACTIVE check-in at start inclusive/end exclusive; original repeated attendance; no undo | `check-ins.test.ts`20, `attendance-migration.test.ts`1, `f-07.spec.ts`14; Final journey3 | UAT-02 PASS; cloud attendance retention pending |
| F08 / 3 | Owner read-only distinct-person report; registered/cancelled/attended, stable pages and consistent snapshot | `reports.test.ts`9, `f-08.spec.ts`12, Final journey3; repeated history, concurrent writes, legacy81-person roster, new-process retrieval | UAT-03 PASS; cloud report retention pending |
| F09 / 2 | One current Instructor/event, retained history, overlap/adjacency guard, assigned-only teaching reads | `instructor.test.ts`, `instructor-migration.test.ts`, `sprint2-acceptance.test.ts`, `f-09.spec.ts` | UAT-06 scoped PASS; cloud assignment durability pending |
| F10 / Final | Existing actions under Manage, desktop table/mobile cards, registration cards, shared focus/reduced-motion/form styles | `f-10.spec.ts`9 with mocked APIs/real built UI; affected DB-backed feature cases retained in112-case browser CI | UAT-05 layout/focus/messages PASS; full keyboard/screen-reader behavior outside this manual round |
| SYS01 / 1-3 | Pinned workspaces, six additive migrations, guarded separate test DB, build/CI/Docker and deployment procedure | Unit/integration/build/Docker CI; migration-history, preservation and config checks | Final main/deploy/redeploy identity and reproducible human handoff |

F10 UI-only fixture screenshots are genuine browser renders using mocked API responses. They demonstrate presentation, not database persistence. Final journey screenshots come from real guarded PostgreSQL fixtures but still are not deployed-UAT evidence. [Program register](program-evidence.md) keeps those boundaries explicit.
