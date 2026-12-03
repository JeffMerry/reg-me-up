# Program evidence

Manual evidence: [6 UAT cases / 30 actions PASS](uat-case-pack.md). Automated evidence: [release 93 unit / 137 integration / 112 browser PASS](verification.md).

## Manual product demonstrations

| Case | Demonstration | Tester | Main evidence URL |
|---|---|---|---|
| UAT-01 | Register → cancel → new ACTIVE ID; retained old history | Kawinpop Churari | [UAT-01](https://github.com/JeffMerry/reg-me-up/tree/main/docs/evidence/final/reg-me-up-uat/UAT-01) |
| UAT-02 | Owner check-in, read-back timestamp and API IDs | Kawinpop Churari | [UAT-02](https://github.com/JeffMerry/reg-me-up/tree/main/docs/evidence/final/reg-me-up-uat/UAT-02) |
| UAT-03 | Report Registered 1 / Cancelled 0 / Attended 1 | Kawinpop Churari | [UAT-03](https://github.com/JeffMerry/reg-me-up/tree/main/docs/evidence/final/reg-me-up-uat/UAT-03) |
| UAT-04 | Login/role/ownership screens, owner roster and supplemental Report API 403 | Benjamin Garforth | [UAT-04](https://github.com/JeffMerry/reg-me-up/tree/main/docs/evidence/final/reg-me-up-uat/UAT-04) |
| UAT-05 | Desktop/320 × 390 px, visible focus and status messages | Benjamin Garforth | [UAT-05](https://github.com/JeffMerry/reg-me-up/tree/main/docs/evidence/final/reg-me-up-uat/UAT-05) |
| UAT-06 | Cancellation, capacity, assignment, overlap/non-overlap and teaching access | Benjamin Garforth | [UAT-06](https://github.com/JeffMerry/reg-me-up/tree/main/docs/evidence/final/reg-me-up-uat/UAT-06) |

New image URLs are prepared on `main` for the documentation merge. Tested-version metadata and omitted manual checks are recorded once in the UAT pack.

Supplemental Report API denial: [UAT-04/06.png](https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/reg-me-up-uat/UAT-04/06.png) shows the request URL, HTTP403 and `FORBIDDEN / Access denied.`

## Automated demonstrations

| ID | What was checked | Result / source |
|---|---|---|
| FP01 | Real-DB register/cancel/re-register/check-in/report at 320/390/1440 | 3 Final journey cases PASS; [test](https://github.com/JeffMerry/reg-me-up/blob/main/e2e/final-acceptance.spec.ts) |
| FP02 | Repeated histories: distinct people, saved timestamp, pagination/snapshot | F08 9 integration tests PASS; [test cards](test-excerpts.md) |
| FP03 | Role/owner/DTO and unchanged records | F08 access case PASS; [test cards](test-excerpts.md) |
| FP04 | Manage menu, focus, layout and status feedback | 9 UI cases PASS, mocked APIs; [test](https://github.com/JeffMerry/reg-me-up/blob/main/e2e/f-10.spec.ts) |
| FP05 | Capacity61, last-seat race, cutoff and ineligible check-in | Feature assertions PASS in release CI; [verification](verification.md) |

## Selected existing renders

| Figure | Main URL | Provenance |
|---|---|---|
| FP01 report | [1440px](https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/automated-qa/final-report-1440.png) | Earlier local guarded-DB journey; screenshot SHA not recorded |
| FP04 menu | [320px](https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/automated-qa/f10-actions-320.png) | Built UI with mocked API fixture |
| Release pipeline | [Summary](https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/image(20261203-033105).png) | Main614fc2d / run 46932263482 |
| Cloud Run | [Revision](https://raw.githubusercontent.com/JeffMerry/reg-me-up/main/docs/evidence/final/image(20261203-033115).png) | regmeup-00011-6gs, traffic 100% |

Report figures use image → Figure caption → Source. Retention after a real cloud operation remains in [handoff](handoff.md).
