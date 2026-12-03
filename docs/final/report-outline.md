# Self-contained Final PDF and joint demo manifest

2 December 2026. Source requirement checked against the user-supplied6-page Final Delivery handout. This is the compilation manifest, not the finished PDF. Deadline13Dec2026 23:59 Asia/Bangkok. Final identity/UAT/deployed evidence must be filled before issuing the assessed artifact.

## Single-PDF assembly order

| Order / part | Full content to embed | Page/version check |
|---|---|---|
| Cover and navigation | Both names/IDs, theme, one repository URL, immutable submitted main/tag, deployed URL/revision; contents table mapping A-E to real pages/IDs | Populate after release; page numbers computed from final rendered PDF, never guessed |
| A /35 points | Full [feature completion](completion.md) and captioned [program evidence](program-evidence.md), including saved data, meaningful rejection and direct backend role/ownership evidence on final deployed version | Add actual roles/IDs/preconditions/steps/expected/actual/commit/revision; distinguish mocked UI from real DB/deployed evidence |
| B /15 | [Two chains](review-chains.md) from Sprint2 and3, concise all-sprint history, [both contributions/AI use](contributions.md) once | Preserve actual review states/times, branch/author/reviewer, staging and main release history |
| C /20 | Full [SRS](../srs.md), [inventory](../features.md), [System SDS](../system-sds.md), [UI specification](../ui-spec.md), contracts/AC/STS below and [31-row final matrix](traceability.md) | Full documents inside this PDF; use appendices/internal page references rather than external specification links |
| D /20 | [Verification](verification.md), two [actual test excerpts](test-excerpts.md) with setup/results, [DoD/defects/debt](product-dod.md), completed independent UAT/retests, actual release/deploy/durability and [setup summary](setup-and-release.md) | Required cases stay enabled; actual final counts/failures/skips/versions; reproducible config examples contain no real secrets |
| E /10 | Video title/YouTube access, exact demonstrated release, timestamp index; [handoff](handoff.md) supplies real values | Both students present the actual final running product together; verify anyone with link can watch |

## Complete contract/AC/STS appendix manifest

Include all content, retaining IDs and relevant shared design/setup context; a link to these files alone is insufficient.

- Sprint1: [SYS01](../sprints/sprint-1/sys-01.md), [F01](../sprints/sprint-1/f-01.md), [F02](../sprints/sprint-1/f-02.md), [F03](../sprints/sprint-1/f-03.md), [F04](../sprints/sprint-1/f-04.md), [STS](../sprints/sprint-1/sts.md).
- Sprint2: [confirmed decisions](../sprints/sprint-2/decisions.md), [shared system design](../sprints/sprint-2/system-design.md), [F05](../sprints/sprint-2/f-05.md), [F06](../sprints/sprint-2/f-06.md), [F09](../sprints/sprint-2/f-09.md), [STS](../sprints/sprint-2/sts.md).
- Sprint3: [confirmed Q09](../sprints/sprint-3/README.md), [F07](../sprints/sprint-3/f-07.md), [F08](../sprints/sprint-3/f-08.md), [STS](../sprints/sprint-3/sts.md).
- Final UI: [F10 refinement contract/checklist](../sprints/f-10-ui-refinement.md), relevant [QA/UAT actual outcomes](../sprints/sprint-3/final-qa-uat.md); full required assessed material replaces stale historical statuses through the current package, not silent deletion.
- Design/source supplements: [current Prisma schema](../../server/prisma/schema.prisma), six migration identities, [dependencies](../dependency-versions.md) and setup/configuration summary. Put large technical detail in the same PDF appendix and link to its pages.

## Video run-of-show: planned, not recorded

The handout says at most10 minutes on page2 but maximum4 minutes in Part E/page4. Use a conservative **at most4-minute** plan until clarified; do not claim instructor clarification has happened.

| Planned segment | Actual demonstration to record |
|---|---|
| 0:00-0:25 | Both students together: names/theme, deployed assessed version |
| 0:25-1:45 | Participant register/cancel/new-ID re-register; owner check-in and persisted unique-person report |
| 1:45-2:35 | Owner event/deadline or Instructor workflow and an important business-rule rejection |
| 2:35-3:25 | Backend forbidden-role/ownership rejection and retrieval of saved records on named deployed version |
| 3:25-3:55 | Both students explain completion, real test/UAT result and known limitations |

These are proposed timing allocations, not timestamps in an existing video. Actual recording may need pre-created safe fixtures because a live event's cancellation/check-in windows differ. Explain those real conditions without a production clock hook, reset or fabricated transition.

## Final artifact checks

Render the complete PDF and inspect every page: readable screenshots/logs/code/tables at normal size, working internal references, correct fonts/page breaks and no clipped Thai/English text. Verify all31 requirement rows and all feature contracts are embedded, source/deployment/video identities agree, no password/token/secret is visible, both students cross-check contributions, and unresolved failures/gaps remain explicit. Calculate PDF hash only after final bytes, store separately, then record human LEB2 receipt. No fixed page limit is specified by the handout.
