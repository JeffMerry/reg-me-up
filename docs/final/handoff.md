# Final UAT, release and submission record

2 December 2026. This is an explicit **unfilled acceptance record**, not execution evidence. #74 JeffMerry coordinates the document; #75 THN4 supplies actual release/deploy checks. Issue73 is closed, but the PR78 approval explicitly leaves independent UAT outstanding. Record the real outcome even if a gate fails; no checkbox is completed from an Issue's state alone.

## Independent UAT and retests

| Field | Required actual value | Current status |
|---|---|---|
| Independent tester/name/relationship to developers | Actual person who did not develop the product; peer developer review is insufficient | NOT PROVIDED |
| Date/timezone, browser/device and assistive technology | Actual execution details | NOT RUN |
| Candidate commit/tag, deployed URL/revision | Exact assessed source and deployment | PENDING #75 |
| Relevant Lab6 case IDs and selected affected journeys | Reuse applicable Lab6 cases; do not invent earlier results | NOT MAPPED TO AN ACTUAL TESTER RUN |
| Preconditions / synthetic account and record references | Safe role/IDs, no credentials | NOT RECORDED |
| Steps / expected / actual / PASS-FAIL-BLOCKED | Tester records register/cancel/re-register/check-in/report; edit/capacity/deadline; Instructor history/access; wrong-role/owner denials | NOT RUN |
| Keyboard/screen-reader/accessibility findings | Real navigation/focus/Escape/labels/announcements and device sizes | NOT RUN |
| Defect ID/severity/disposition/fix SHA | Assign owning feature and accepted action for each actual finding | PENDING FINDINGS |
| Independent retest/date/version/result | Affected journeys repeated after accepted fixes | NOT RUN |

The [existing QA UAT scenarios](../sprints/sprint-3/final-qa-uat.md#uat-scenario-checklist) are the starting checklist. No new product policy is created by this record. Keep the original tester report as evidence when received.

## Release and deployment identity

| Field | Actual value |
|---|---|
| Reviewed staging candidate / document PR | Starting staging `7d735ec`; document [PR79](https://github.com/JeffMerry/reg-me-up/pull/79) (`docs/final-docs` to `sprint/03-staging`), THN4 review pending; final release staging SHA PENDING |
| Release PR / author / independent peer approval | PENDING #75 |
| Immutable submitted main SHA / tag | PENDING; no tag created by this task |
| Final CI run/job / tested SHA / counts / failures/skips | PENDING for release; prior C78 is in [verification](verification.md) |
| Delivery run/job and image digest | PENDING #75 |
| Migration job/result and checksum preservation | PENDING #75 |
| Cloud Run region/service/revision/traffic/URL | PENDING #75; do not reuse old revision as Final proof |
| Post-deploy health/ready and major positive/negative journeys | NOT RUN for Final |

## Durable-data operation

Capture exact before/after source version, operation time and revision, with role/steps/expected/actual. Use real authorized API/DB-backed reads, not local browser state. Do not create or mutate production data from this document.

| Record group | Before restart/redeploy | Actual operation identity | After retrieval / comparison |
|---|---|---|---|
| Registration + cancellation + re-registration history | IDs/status/times PENDING | Run/revision/time PENDING | NOT RUN |
| Current/ended Instructor assignment and teaching retrieval | Event/instructor/assignment IDs PENDING | PENDING | NOT RUN |
| Attendance | Registration/attendance/actor IDs and original timestamp PENDING | PENDING | NOT RUN |
| F08 report | Expected distinct registered/cancelled/attended, participant IDs/time PENDING | Same named deployed version | NOT RUN |

An unsuccessful operation is FAIL/BLOCKED, not silently replaced by a later screenshot. Retest a newly reviewed version when needed and retain both records.

## PDF, video and human submission

| Field | Actual value / gate |
|---|---|
| Final PDF filename/version and immutable source | PENDING; [manifest](report-outline.md) is prepared, final PDF not built |
| Full appendices/page navigation, captions/readability | PENDING rendered final inspection |
| Both students' joint actual-product demo | NOT RECORDED |
| YouTube title/URL/view permission and segment timestamps | PENDING; no invented video URL |
| Exact demonstrated deployed version | PENDING, must match assessed release |
| Final PDF SHA256 | PENDING; compute after the final bytes and store here or separate receipt, not inside the PDF being hashed |
| THN4 final report/release cross-check | PENDING |
| Human submitter/date/time/LEB2 receipt | NOT SUBMITTED; due13Dec2026 23:59 Asia/Bangkok |
| Grading access checked and retained | PENDING actual deployment/repository access check |

Only the authorized human submission and real receipt close the submission gate. A docs merge does not close #74 or establish UAT/deployment readiness.
