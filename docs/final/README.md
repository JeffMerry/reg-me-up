# Final delivery evidence package

Updated 3 December 2026 (Asia/Bangkok).

ชุดนี้รวมผลทั้งระบบสำหรับส่ง Final. Contract/AC/STS ของแต่ละ Feature อยู่ใน [Sprint records](../sprints/README.md); ภาพและ log เปิดจาก [Evidence index](../evidence/README.md).

| Item | Latest verified result |
|---|---|
| Main release | [PR81](https://github.com/JeffMerry/reg-me-up/pull/81), commit `614fc2d5f162424861d4fd1a0f5cfcbed7871e25` |
| Review | JeffMerry APPROVED before merge; PR79 documents approved by THN4 |
| CI | [Release run 46932263482](https://github.com/JeffMerry/reg-me-up/actions/runs/46932263482): 93 unit / 137 integration / 112 browser; typecheck/build/Docker PASS |
| Deployment | `regmeup-00011-6gs`, traffic 100%; migration and public smoke PASS |
| Product URL | https://regmeup-nxoa6mi4ha-as.a.run.app |
| Manual UAT | [6 cases / 30 actions PASS](uat-case-pack.md); Kawinpop Churari: 01–03, Benjamin Garforth: 04–06 |
| Remaining | UAT version/final decision, cloud retention, final PDF/video and submission receipt — [handoff](handoff.md) |

## Report sources

| Part | Content |
|---|---|
| A | [Feature completion](completion.md), [program evidence](program-evidence.md) |
| B | [Review chains](review-chains.md), [contributions and AI use](contributions.md) |
| C | [SRS](../srs.md), [inventory](../features.md), [SDS](../system-sds.md), [31-requirement matrix](traceability.md) |
| D | [Verification](verification.md), [test cards/excerpts](test-excerpts.md), [UAT](uat-case-pack.md), [DoD](product-dod.md), [setup](setup-and-release.md) |
| E / appendices | [PDF/video manifest](report-outline.md), [submission record](handoff.md) |

Keep the full engineering appendices in the final PDF. Image links target `main`; new evidence links are prepared for the documentation merge. Historical test results retain their original tested version.
