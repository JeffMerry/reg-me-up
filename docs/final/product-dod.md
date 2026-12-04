# Product Definition of Done, defects and debt

Updated 3 December 2026. Main614fc2d; release CI 93/137/112 and deployment PASS. Manual UAT: 6 cases / 30 actions PASS; remaining evidence in handoff.

| Gate | Evidence / current outcome | Status / owner |
|---|---|---|
| Agreed FR/BR scope implemented | F01-F10 and SYS01 [completion](completion.md); all 11 FR/13 BR accounted for in [matrix](traceability.md) | IMPLEMENTED/AUTOMATED PASS; independent acceptance still pending |
| Meaningful enabled automated tests | R81:93 unit/137 integration/112 browser; migration/typecheck/build/Docker SUCCESS; actual excerpts/TDD retained | PASS main614fc2d / run 46932263482 |
| Different teammate review and integration | PR77–79 and PR81 approved and merged; reviewers recorded in review chains | PASS; final artifact review remains under #74 |
| Independent UAT and affected retests | [Execution pack](uat-case-pack.md): 6 cases / 30 actions PASS within reduced screenshot-based scope; [acceptance register](handoff.md) | Manual scoped checks PASS; exact tested version, final independent acceptance and any defect-fix retest remain separate/pending |
| Final main release | PR81/main614fc2d; THN4 author, JeffMerry approval before merge | PASS |
| Same-version GCP pipeline deployment | run 46932263482; migration SUCCESS; regmeup-00011-6gs, traffic 100%; public smoke PASS | PASS |
| Durable data after real restart/redeploy | C78 app-process checks PASS; final cloud before/after IDs absent | CLOUD NOT RUN #75; browser reload is insufficient |
| Full final engineering documents | Full SRS/inventory/SDS/contracts/AC/STS retained; PR79 approved; current UAT documentation is a follow-up | Current follow-up ready for review; final PDF check pending |
| Self-contained PDF and internal references | [Manifest](report-outline.md); final pages/font/readability checks require compiled final artifact | NOT BUILT #74 |
| Joint demo/YouTube access | Actual final deployed version must be presented by both students together | NOT RECORDED #74 |
| Immutable submitted identity and receipt | [Submission fields](handoff.md); final PDF hash computed only after final bytes | NOT SUBMITTED #74 |

## Defect and disposition register

| ID / category | Behavior and impact | Actual fix / verification | Current disposition |
|---|---|---|---|
| FD01 / resolved test-fixture defect | Old F03/F02 dates became past; registration/publication-flow assertions failed for closed fixtures | `27e10b9`/`dc0b508` use future synthetic dates; latest C78 full regression PASS. [Original failed local results](../sprints/sprint-3/f-08-evidence.md) retained | Resolved for candidate; not evidence of a production policy bug |
| FD02 / resolved missing change | PR78 `5c42de4` omitted focus CSS; three Final journey tests failed before executing lifecycle | `cb53461` includes focus/reduced-motion CSS; C78 PASS112 browser including3 real-DB integrated journeys | Resolved; original failed CI retained in [verification](verification.md) |
| FD03 / resolved usability | Fresh registration detail/list refresh could steal focus or temporarily remove the return target | `dc0b508` keeps initial focus keyed to registration ID; `ead682c` updates the mounted list row after detail read; C78 including delayed-detail/focus/F10 cases PASS | Resolved automated scope; human accessibility acceptance pending |
| FD04 / conditional data-quality anomaly | Legacy multiple attendance rows for one person can conflict with immutable current lifecycle | F08 counts person once, earliest persisted timestamp, no history rewrite; synthetic contradictory fixture passes | No production occurrence established. If found, record affected IDs/version and obtain reviewed remediation; do not silently delete history |
| FD05 / documentation follow-up | PR78 description remained plan-only while implementation/CI were complete; root docs still called F08 contract-only | #74 reconciles current repository docs/identities; historical review records unchanged | Current docs need THN4 review; no runtime blocker inferred |
| FG01 / acceptance gap | Tester names and scoped expected/actual results supplied; tested SHA/revision and final release acceptance not supplied | Manual UAT PASS within revised scope; no inference of full AC/accessibility coverage | OPEN for remaining metadata/final acceptance; see execution pack and handoff |
| FG02 / retention gap | Main614fc2d is deployed; cloud before/after retention still absent | Collect same record IDs around a real restart/redeploy | OPEN #75 |

Remaining evidence: UAT version/final decision, cloud retention, final PDF/video and submission receipt.

## Technical debt and known limits

| Item | Impact / reason | Next action |
|---|---|---|
| Global Instructor schedule advisory mutex | Simple safe ordering serializes schedule writers across events; may limit future concurrent scheduling throughput | Retain correctness now; profile only if real workload warrants finer locking, with reviewed race tests. No performance SLA is claimed |
| Large shared route/view modules and repeated UI patterns | Cross-feature UI changes require careful regression and can be harder to maintain | Refactor reusable controls/read-state handling in bounded follow-up changes after assessed version is frozen |
| F10 presentation tests mock APIs | Fast layout/keyboard tests cannot establish persistence/auth by themselves | Retain real-DB feature/Final suites and independent UAT; keep screenshot provenance explicit |
| No attendance undo/export/QR/self-sign-up | Deliberate scope limitations, not unfinished required features and not automatically debt | Discuss a future contract change only if stakeholder scope expands |

Final readiness requires all required gates above, not just a green CI badge. Any accepted critical finding blocks release until a meaningful fix and independent retest are recorded.
