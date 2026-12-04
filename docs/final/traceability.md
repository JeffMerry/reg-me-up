# Final candidate requirement-to-verification matrix

Updated 3 December 2026. Retains all 11 FR / 13 BR / 7 NFR IDs and original AC/STS identifiers.

## Result and identity convention

R81 = main614fc2d / release run 46932263482, 93 unit / 137 integration / 112 browser PASS. Runtime/tests/workflows match C78; GitHub comparison shows documentation-only changes. Matrix results below use R81; C78 remains the historical provenance.

`C78` = [CI 46893793650](verification.md), reviewed head `ead682c7c77fcddbbbf14e59b543e474c7281efc`, actual test-merge checkout `a5d92337a3c37254a34c17abd69916f8723b9449`; unit 93/integration 137/browser 112 PASS. `I/` = `server/tests/integration/`; `U/` = `server/tests/unit/`; `E/` = `e2e/`. Files/test descriptions below identify executed selections, not a proof of every possible input. `FINAL INCOMPLETE` tracks final acceptance/retention/submission evidence. Current main614fc2d passed release 93/137/112; manual UAT 6/6 cases PASS within the [recorded scope](uat-case-pack.md).

Planned IDs: [Sprint1 STS](../sprints/sprint-1/sts.md), [Sprint2 STS](../sprints/sprint-2/sts.md), [Sprint3 STS](../sprints/sprint-3/sts.md). Current release is main614fc2d, run 46932263482; submitted commit/tag remains in [handoff](handoff.md).

## Functional requirements

| ID | Feature / sprint | AC / planned verification | Actual file / observable assertion | Candidate result / final gap |
|---|---|---|---|---|
| FR-01 | F01 /1 | AC01-02/14; TEST01-02/14.B-C | `I/auth.test.ts`, `E/f-01.spec.ts`: identity, SID/CSRF rotation, logout replay and absolute8-hour boundary | PASS R81; FINAL INCOMPLETE: deployed sessions/UAT |
| FR-02 | F02 /1+Lab7 | AC03/14; TEST03/14.E-F | `I/events.test.ts`, `U/events-validation.test.ts`, `E/f-02.spec.ts`: valid1/60, invalid61/no-insert, optional description | PASS R81; FINAL INCOMPLETE: deployed boundary/API evidence |
| FR-03 | F02 /1 | AC09/11/14; TEST09/11/14.A | `I/events.test.ts`, `E/f-02.spec.ts`: published-only public list/detail, full visibility, safe DTO/order/pages | PASS R81; final acceptance pending; manual UAT in case pack |
| FR-04 | F03 /1 | AC04/09/10; TEST04/09/10 | `I/events.test.ts`, `E/f-03.spec.ts`: real register, own persisted ID and new OS-process retrieval | PASS R81; cloud retention/final acceptance pending |
| FR-05 | F04 /1 | AC08/09/14; TEST08/09/14.J-L | `I/events.test.ts`, `E/f-04.spec.ts`: owner-authorized private roster/totals, denied other owner | PASS R81; final deployed access check pending |
| FR-06 | F05 /2 | S2-F05-AC01-06; S2-T05-01-07 | `I/cancellation.test.ts`, `I/sprint2-acceptance.test.ts`, `E/f-05.spec.ts`: history/seat/cutoff/repeat/new-ID/restart; Final journey | PASS R81; independent acceptance and cloud lifecycle pending |
| FR-07 | F06 /2 | S2-F06-AC01-07; S2-T06-01-08 | `I/event-management.test.ts`, `I/instructor.test.ts`, acceptance and `E/f-06.spec.ts`: partial edit, deadline, version, overlap, rollback/restart | PASS R81; final deployed boundary/final acceptance pending |
| FR-08 | F07 /3 | S3-F07-AC01-08; S3-T07-01-08 | `I/check-ins.test.ts`: persisted actor/time, exact ACTIVE/window, repeats/races/rollback/restart; `E/f-07.spec.ts`, Final journey | PASS R81; cloud attendance retention/final acceptance pending |
| FR-09 | F08 /3 | S3-F08-AC01-06; S3-T08-01-06 | `I/reports.test.ts`: counts distinct people, legacy history, snapshot barriers, pages, role/DTO and new process; `E/f-08.spec.ts`, Final journey | PASS R81; final deployed totals/retention/final acceptance pending |
| FR-10 | F09 /2 | S2-F09-AC01-03/05-07; S2-T09-01-04/06-08 | `I/instructor.test.ts`, migration/acceptance and `E/f-09.spec.ts`: assign/replace/remove, history/version, no-write denials, overlap | PASS R81; final deployed assignment/UAT pending |
| FR-11 | F09 /2 | S2-F09-AC04-07; S2-T09-05-08 | `I/instructor.test.ts`, acceptance and `E/f-09.spec.ts`: assigned-only safe teaching DTO, former/unassigned denial and restart | PASS R81; cloud teaching retrieval/UAT pending |

## Business rules

| ID | Feature / sprint | AC / planned verification | Actual file / observable assertion | Candidate result / final gap |
|---|---|---|---|---|
| BR-01 | F02/F06 /1-2 | AC03/TEST03; S2-F06-AC03/T06-03 | `I/events.test.ts`, `U/events-validation.test.ts`, `I/event-management.test.ts`: create and explicit edit integer1-60; invalid types/bounds; omitted legacy remains | PASS R81; final deployed1/60/61 and inventory pending |
| BR-02 | F03/F05/F06 /1-2 | AC05/07, TEST05/07; S2-T05-06/T06-06 | `I/events.test.ts`, cancellation/management: observed real lock waiters, last-seat one success, seat-return/capacity-count guards | PASS R81; no load-throughput guarantee claimed; deployed checks pending |
| BR-03 | F03/F05 /1-2 | AC06/TEST06; S2-T05-04/06 | `I/events.test.ts`, cancellation/Final journey: duplicate-before-full, unique ACTIVE pair, new ID after cancellation | PASS R81; final workflow/UAT pending |
| BR-04 | F01/F03/F05 /1-2 | AC09/TEST09; S2-T05-05 | `I/auth.test.ts`, events/cancellation: Participant-only writes and own-row reads; denied other role/user with original state retained | PASS R81; deployed denial/UAT pending |
| BR-05 | F02/F04-F09 /1-3 | AC08/09/15; S2 access AC; S3-T07-05/T08-04 | `I/events.test.ts`, management/instructor/check-ins/reports: owner-filtered private data and non-owner404 before metadata | PASS R81 including F08; final deployed role/owner matrix pending |
| BR-06 | F06 /2 | S2-F06-AC02 /S2-T06-02 | `I/event-management.test.ts`, acceptance: explicit cutoff -1/0/+1ms, null=start, duplicate precedence and invalid deadline | PASS R81; final deployed cutoff demonstration pending |
| BR-07 | F05 /2 | S2-F05-AC01-04 /S2-T05-01-04 | `I/cancellation.test.ts`, acceptance, `E/final-acceptance.spec.ts`: retained cancellation/time, repeated no-op, new-ID re-register before cutoff | PASS R81; UAT/redeploy history pending |
| BR-08 | F06 /2 | S2-F06-AC03/04/06 /S2-T06-03/04/06 | `I/event-management.test.ts`: explicit1-60/>=ACTIVE, omitted legacy>60 retained, same-version race and rollback | PASS R81; no global upper-bound migration; live inventory not inferred |
| BR-09 | F07 /3 | S3-F07-AC01-04/06 /S3-T07-01-04/06 | `I/check-ins.test.ts`, attendance migration, Final journey: exact ACTIVE ID, server window, original repeat201/200, cancelled old-ID409 | PASS R81; final deployed actor/time/retention pending |
| BR-10 | F08 /3 | S3-F08-AC01-03/05 /S3-T08-01-03/05 | `I/reports.test.ts`: repeated histories2/1/1, earliest legacy attendance, old/fresh snapshot with concurrent write, stable21/81 people; Final journey1/0/1 | PASS R81; final deployed counts/UAT pending |
| BR-11 | F09 /2 | S2-F09-AC05 /S2-T09-06 | `I/instructor.test.ts`, acceptance: owner+role/CSRF matrix, wrong owner safe404 and no writes | PASS R81; final deployed denial pending |
| BR-12 | F09 /2 | S2-F09-AC01-03 /S2-T09-01-04 | `I/instructor.test.ts`, instructor migration, acceptance and schedule units: role/FK/current uniqueness, history/no-op, overlap/adjacency and cross-event race | PASS R81; final cloud assignment/policy demonstration pending |
| BR-13 | F09 /2 | S2-F09-AC04-05 /S2-T09-05-06 | `I/instructor.test.ts`, acceptance: current assigned-only reads, denied mutation/private roster and former assignment after restart | PASS R81; deployed role/retention pending |

## Non-functional targets and actual comparisons

| ID / responsibility | Existing target / planned test | Actual method / measurement and comparison | Candidate result / uncovered scope |
|---|---|---|---|
| NFR-01 / all protected features,1-3 | Tested anonymous/wrong-role/wrong-owner operations deny without private fields; TEST08/09/15 plus S2/S3 access AC | Direct HTTP401/403/404 and allowlist/no-secret/no-write assertions in auth/events/cancellation/management/instructor/check-ins/reports. Positive owner/resource controls included | PASS R81 selected matrix meets target; not exhaustive security audit; final deployed matrix/UAT pending |
| NFR-02 / F03/F05/F07/F08,1-3+cloud | Same successful IDs/state after app process restart without reseed; TEST10 and feature restart cases; actual redeploy retention | Integration tests spawn new app processes; saved registration/attendance/report values recovered. Browser Final journey verifies saved timestamp after reload, a separate weaker operation | Process target PASS R81; actual Cloud Run restart/redeploy target NOT RUN for Final (#75) |
| NFR-03 / F03/F05/F06/F07/F09,1-3 | Two last-seat contenders: one success and bounded count; same pair one ACTIVE; TEST06/07 and feature lock cases | Real PostgreSQL wait observers, concurrent same-event/cross-event writes, final counts, rollback and clock-after-lock boundaries | PASS R81 selected invariants; no invented requests/second or latency SLA |
| NFR-04 / F01+role extensions,1-3 | Hashes not plaintext; logout replay/absolute8-hour expiry and safe captured responses/logs; TEST02/12 | `I/auth.test.ts` checks salted hashes, captured secret exclusion, invalid/replayed/expired sessions; role extensions in Instructor/check-in/report access cases | PASS R81 assertions; not a review of every production log or penetration test |
| NFR-05 / SYS01,1-3 | Pinned setup/install/migration/seed/build/tests without production secrets; TEST13 and Docker/CI | Fresh CI service provisions separate databases, repeats migrations/seed, checks guard/checksums, builds UI/server/container. Recorded Node22.23.4/npm10.9.9/PG17.11 | PASS R81 CI reproducibility; GCP deployment PASS; private handoff and human fresh setup pending |
| NFR-06 / F01-F10,1-3+Final | Relevant loading/empty/error/validation/retry states; visible keyboard focus/modal behavior; no page overflow at 1440/390/320; TEST14.A-N/UIV01-14 and F10 checklist |112 browser cases include focus, modal restoration, role clearing, uncertain outcomes, long text and viewport overflow.9 F10 cases use real built UI with mocked APIs;3 Final journeys use guarded real DB | PASS R81 automated selections; human screen-reader/keyboard/device UAT remains INCOMPLETE; not WCAG certification |
| NFR-07 / F09,2-3 | Assignment retrieval after new process; deny anonymous/wrong-role/unassigned without private data | `I/instructor.test.ts` and `I/sprint2-acceptance.test.ts`: teaching DTO, current/former Instructor, restart, no-write denials | PASS R81; final deployed assignment/teaching continuity and UAT pending |

This matrix records candidate PASS and Final INCOMPLETE together rather than hiding release gaps. Failed historical setup/browser attempts remain in feature/QA evidence; [verification](verification.md) separates their tested identities. Any runtime fix after C78 requires new review/tests/version mapping before submission.