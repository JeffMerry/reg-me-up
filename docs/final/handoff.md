# Final UAT, release and submission record

Updated 3 December 2026 (Asia/Bangkok). Owners: JeffMerry #74 documents/submission; THN4 #75 release; independent testers provide UAT and final acceptance.

## Release and deployment

| Field | Verified value |
|---|---|
| Document integration | PR79, head `9d26d61`, THN4 APPROVED 2Dec16:11:44 UTC; merge `4dd74b1` |
| Release | [PR81](https://github.com/JeffMerry/reg-me-up/pull/81), THN4 author, JeffMerry APPROVED 2Dec17:10:06 UTC |
| Main | `614fc2d5f162424861d4fd1a0f5cfcbed7871e25`, merged 2Dec17:11:06 UTC |
| CI | [Run46932263482](https://github.com/JeffMerry/reg-me-up/actions/runs/46932263482), test job143643912329; 93 unit / 137 integration / 112 browser PASS; typecheck/build/Docker PASS |
| Deployment | job 143645156146; SUCCESS |
| Image digest | `sha256:3cdce748dedafbaba61369c48d76b76a73bdf5a7b50fb18c9e15593565a42156` |
| Migration | `regmeup-migrate-9cbjn` completed successfully |
| Cloud Run | project `cpe334-reg-me-up-513615`; region `asia-southeast1`; service `regmeup`; revision `regmeup-00011-6gs`; traffic 100% |
| URL | https://regmeup-nxoa6mi4ha-as.a.run.app |
| Public smoke | PASS: `/api/health`, `/api/ready`, `/api/events`, `/`; 3Dec00:17:23 Asia/Bangkok |

## Independent UAT

| Item | Record |
|---|---|
| Results | [FINAL-UAT-01–06](uat-case-pack.md): PASS, 30/30 revised manual actions |
| Testers | Kawinpop Churari (softkoi): 01–03; Benjamin Garforth: 04–06 |
| Evidence | Screenshots on the product URL above; Chrome Incognito; available timestamps/IDs listed per case; UAT-05 date/time and some device/browser details remain unrecorded |
| Scope | Actions/Expected/Actual follow the supplied images; omitted checks remain listed in the execution pack |
| Tested SHA/revision | PENDING confirmation of the version used during UAT; not inferred from current main |
| Final independent release decision | PENDING |
| Defect-fix retest | NOT RUN; record separately if an accepted defect is fixed |

## Remaining evidence

| Item | Needed |
|---|---|
| Cloud retention | Same registration/cancellation, assignment, attendance and report records before → real restart/redeploy → after, without reseed/reset |
| UAT metadata | Tested SHA/revision and missing execution dates/device details; final tester decision |
| Final PDF | Filename/version, rendered page/link check, submitted commit/tag, SHA256 after final bytes |
| Joint video | Title, YouTube URL/access, demonstrated version and timestamps; at most 4 minutes |
| Human submission | Submitter, date/time, LEB2 receipt and grading-access check |
| Deadline | 13 December 2026, 23:59 Asia/Bangkok |

Record a later documentation release separately from the UAT version. #74 and #75 remain open until their remaining evidence is complete.

## Before the documentation merge

1. Keep the current UAT version/result recorded separately from the later documentation release.
2. If using the docs-triggered redeploy for retention evidence, capture the existing registration/history, Instructor, check-in and report records before merge.
3. After teammate review and CI, merge the docs and image files together; Deploy demo supplies the new main/run/revision.
4. Read the same records after deployment and compare IDs/status/time/counts. Report API HTTP403 / FORBIDDEN evidence is stored as `docs/evidence/final/reg-me-up-uat/UAT-04/06.png`; include it with the documentation merge.
