# Final delivery plan

Updated2 December 2026, Asia/Bangkok. Target submission:13 December 2026,23:59. This plan does not establish accepted release or submission. The [current Final package](README.md) records implementation/CI evidence and open UAT/deployment gates.

## Current progress

- #72 F08: PR77 approved by THN4 and merged into staging as8cf5322.
- #73 QA/F10: PR78 approved by JeffMerry on ead682c and merged as7d735ec. CI46893793650 passes93 unit/137 integration/112 browser plus build/Docker. Issue73 is closed, but independent UAT remains outstanding in the [handoff](handoff.md).
- #74: JeffMerry prepares [document PR79](https://github.com/JeffMerry/reg-me-up/pull/79) on `docs/final-docs` from7d735ec. THN4 review, final PDF/video/submission remain pending.
- #75: THN4 owns final main/release/deploy/durability, with JeffMerry review. No Final deployment is inferred from feature merges.

| Issue | Owner | Different teammate reviewer | Planned branch / PR |
|---|---|---|---|
| [#72 F08 report](https://github.com/JeffMerry/reg-me-up/issues/72) | JeffMerry | THN4 | feature/f-08-report → sprint/03-staging |
| [#73 F07 gaps, F10, QA/UAT](https://github.com/JeffMerry/reg-me-up/issues/73) | THN4 | JeffMerry | test/final-qa-f07-f10 → sprint/03-staging |
| [#74 documents/demo/submission](https://github.com/JeffMerry/reg-me-up/issues/74) | JeffMerry | THN4 | docs/final-docs → sprint/03-staging |
| [#75 release/durable data](https://github.com/JeffMerry/reg-me-up/issues/75) | THN4 | JeffMerry | sprint/03-staging → main |

Integration starts from released main c5a6b1dc72f5e83de6ea1437f6fe94c6705ac0fa. Preserve the D2 identity and historical authorship. Four main PRs are a planning target; necessary fix or post-release documentation PRs must not be hidden to meet a numerical limit. No self-approval.

## Sequence and gates

1. #72: prepare/review contract clarification first; retain domain RED on a functioning guarded fixture/route, implement API/UI, run actual AC selections and regression, then obtain implementation review/CI/staging integration. Reuse existing F07/schema and approved Q09 counting rules.
2. #73: prepare the audit/UAT checklist in parallel. Complete F10 across F01–F09 only once they are integrated. Fix functional findings under the owning feature, retain actual defect/retest versions, and obtain independent acceptance. A developer's self-check is not independent UAT.
3. #74: compile full final SRS/inventory/SDS/contracts/AC/STS, traceability, DoD, defect/debt and setup while work proceeds. Embed commands, selected actual source/results and two reviewed history chains from different sprints in the PDF; external document links do not replace required content.
4. #75: after reviewed candidate/QA, run final checks, release staging to main, deploy that identity and compare actual records/IDs before and after restart/redeploy without reseed. Send release evidence to #74.
5. #74 closes after final PDF/video/link checks and human submission receipt. Both students present together. Plan video at most4 minutes pending resolution of the handout's conflicting10-minute/4-minute limits. Record immutable source identity and final PDF hash separately from the PDF whose bytes are hashed.

## Proposed dates

| Target | Output |
|---|---|
| 1–5 Dec | F08 reviewed implementation and feature checks |
| 6–10 Dec | Integrated verification, independent UAT, bounded fixes/retests |
| 11–12 Dec | Final candidate/CI/release/deploy/durability, report and video |
| 13 Dec before23:59 | Final cross-check, human submission and receipt |

Exams1–11Dec constrain capacity. These are targets, not performed actions. Update unresolved AC/blockers honestly rather than marking plans PASS. Keep repository/deployment accessible for grading; never publish passwords/tokens/production connection strings.
