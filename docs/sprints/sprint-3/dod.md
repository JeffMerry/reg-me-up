# Sprint 3 checkpoint Definition of Done

Final reconciliation2Dec2026: PR77 has THN4 approval/staging merge8cf5322; PR78 has JeffMerry approval on ead682c/staging merge7d735ec and CI46893793650 passing93 unit/137 integration/112 browser plus build/Docker. Those implementation/review/CI/staging gates supersede dated pending entries below. Independent UAT and Final main/deploy/submission remain incomplete. Use the [current Product DoD](../../final/product-dod.md), [verification](../../final/verification.md) and [handoff](../../final/handoff.md) for Final acceptance; checklists below retain historical checkpoint context.

## Final QA continuation — Issue #73

- [x] Source audit identifies actual F07 AC01–08 and existing F05/F06/F09 assertions; old pending lists do not create duplicate work.
- [x] F10 screen/state inventory, SRS NFR mapping, severity/disposition register and independent UAT template prepared in [QA/UAT](final-qa-uat.md).
- [x] Three-width integrated lifecycle and F07 delayed-callback follow-up prepared; typecheck includes browser specs, production build and test discovery pass locally.
- [x] User terminal unit retest passes93/93 in10 files (supplied screenshot17:20:48); resolves the agent-local six socket failures. Exact immutable test SHA is not shown in the screenshot.
- [x] User local Compose integration passes137/137 in14 files (supplied output17:24:23), including F0720/F089 and existing feature regressions. No immutable tested SHA shown in output.
- [x] Local browser regression passes103/103 with0 unexpected/flaky/skipped, verified from the HTML report; F0714/F0812/Final journey3 PASS. Representative320/1440 report captures inspected.
- [x] Reviewed QA candidate `cb53461` passes [CI50](https://github.com/JeffMerry/reg-me-up/actions/runs/46639836344), including Docker build; JeffMerry approves starting the F10 plan implementation in PR78. This checkpoint predates the UI changes.
- [x] F10 UI-01/UI-02 implemented in current candidate; focused production-bundle browser selections pass9/9, including My Registrations cards/ticket and Organizer Event Registrations table styling, with synthetic screenshots and keyboard/menu/dialog checks recorded in [QA/UAT](final-qa-uat.md).
- [x] Current committed candidate `3037c87` passes [CI51](https://github.com/JeffMerry/reg-me-up/actions/runs/46690416638): unit93/93, integration137/137, browser112/112, typecheck/build and Docker build.
- [ ] JeffMerry/user reviews rendered F10 implementation; independent accessibility review remains separate from automated checks.
- [ ] Independent non-developer UAT records tester/date/release/expected/actual/findings; accepted fixes have independent retests.
- [ ] JeffMerry completes final implementation review/approval and PR merges into staging. CI is passing, but this checklist does not infer review approval or merge.

## Final continuation — Issue #72, 1Dec2026

Historical D2 gates below retain their checkpoint context; they do not establish Final completion. F08 contract0.1 approval is verified from PR #67. Final owner JeffMerry and peer reviewer THN4 follow the [Final plan](../../final/plan.md).

- [x] THN4 reviewed version0.2 before implementation in [review6128142964](https://github.com/JeffMerry/reg-me-up/pull/77#pullrequestreview-6128142964), confirming work may start; this COMMENTED review is not final feature approval.
- [x] Actual domain RED/GREEN, API/DB privacy/snapshot/pagination/process checks and UI/browser results map to S3-F08-AC01–06 in [F08 local evidence](f-08-evidence.md). Human UAT and cloud checks remain separate.
- [ ] THN4 reviews implementation; required CI passes and feature PR merges to sprint/03-staging.
- [ ] Independent acceptance and remaining feature/UI checks are recorded in #73; final deployed durability in #75; report/video/submission in #74.

## Historical D2 checkpoint

27Nov2026. Owner JeffMerry; different teammate reviewer THN4. Refs #44/#45. Completed local gates refer to [F07 execution evidence](f-07-evidence.md); review/release gates remain explicit.

- [x] Q09 window/eligibility/no-undo and unique-people/current-status policy confirmed by user in chat27Nov2026; definitions/examples recorded before implementation.
- [x] Technical F07/F08 contracts/AC/STS and response precedence reviewed by THN4 in #67 and merged before related implementation.
- [x] Attendance additive migration applies/repeats on guarded local DBs with preservation/constraints tested; original migration files unchanged; no production seed/reset.
- [x] Meaningful domain RED `643dac5` / GREEN `0faf42a` preserved with exact executable assertion.
- [x] Owner-authorized persisted F07 workflow UI→API→DB, repeated/concurrent safety, boundaries/ineligible/forbidden API and seed-free new-process retrieval tested locally.
- [x] Selected browser states, automated keyboard/focus and320/390/1440 evidence recorded; unknown outcome requires explicit read. Human UAT remains separate.
- [x] Exact AC selections map to actual tests/source; F08 and human/cloud remaining work retain owner/target in evidence.
- [ ] Existing Sprint1/2 critical regression on the actual candidate passes; audit gaps are closed or visibly unresolved with release disposition.
- [ ] Feature PR has substantive THN4 review, passing required CI and staging merge; no author self-approval.
- [ ] #44 D2 checkpoint has one meaningful implemented/tested Sprint3 workflow plus complete F07/F08 contracts. This checkpoint does not mean all Sprint3/F08 implementation is finished.
- [ ] #45 provides reviewed main release, actual deployment/redeploy persistence, demos, full traceability/PDF and remaining plan through13Dec; human submission separately recorded.

Historical D2 status after PR #69 (superseded for Final by the continuation gates and F08 evidence above): contracts #67 approved; F07 meaningful workflow has RED/GREEN, exact PR CI45990942080, THN4 approval6089008375 and staging merge `7c85dcc3e762c7f2be62a2285264af8aa4f9a972`. F08 code/tests NOT STARTED. Final combined candidate journeys/G05, main release, cloud persistence/human accessibility/UAT, full PDF and submission remain pending. See [Deliverable2 readiness](../deliverable-2/readiness.md). This update supersedes the stale pending-PR summary above without changing individual DoD gates.
