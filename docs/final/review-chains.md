# Selected cross-sprint Issue and review chains

2 December 2026. Two samples below come from **different sprints**, as the Final handout requires. GitHub Issue/PR metadata, actual review bodies, merge identities and dates were checked. Dates are UTC; add7 hours for Asia/Bangkok. Commit timestamps are not assumed to be test execution timestamps.

| Stage | Sprint2 F05 cancellation | Sprint3 F08 report |
|---|---|---|
| Issue / author | [#41](https://github.com/JeffMerry/reg-me-up/issues/41), JeffMerry | [#72](https://github.com/JeffMerry/reg-me-up/issues/72), JeffMerry |
| Contract before code | Sprint2 planning PR51 and confirmed Q05; [review history](../sprints/sprint-2/review-record.md) | Contract0.1 PR67; clarification [THN4 COMMENTED6128142964](https://github.com/JeffMerry/reg-me-up/pull/77#pullrequestreview-6128142964),1Dec09:07:35, authorizes implementation without final approval |
| Branch / target | `feature/f-05-cancellation` to `sprint/02-staging` | `feature/f-08-report` to `sprint/03-staging` |
| PR | [#57](https://github.com/JeffMerry/reg-me-up/pull/57) | [#77](https://github.com/JeffMerry/reg-me-up/pull/77); PR76 closed during rename, not merged |
| Meaningful RED/GREEN | `4688652ee285bae4d34cc086f86770c9c1d6487d` to `60423732af75b4155aff13553ff3f57fe5e262ac`; persisted own cancellation ACTIVE vs CANCELLED | `06fc198` to `27e10b92af63e57e5bbed7a711289395e78236de`; histories incorrectly cancelled4 vs1 person |
| Reviewed head | `28bee49bbf9cd47477cd3e7e48cf32ed2b9be048` | `f9627bc11cf5e288ae0b974b9a3f25edf9928931` |
| Different teammate approval | [THN4 APPROVED6074898983](https://github.com/JeffMerry/reg-me-up/pull/57#pullrequestreview-6074898983),26Nov13:24:37 | [THN4 APPROVED6128768714](https://github.com/JeffMerry/reg-me-up/pull/77#pullrequestreview-6128768714),1Dec09:49:57 |
| Review substance | Role/owner/CSRF, clock after lock, retained CANCELLED time/history, repeat no extra seat, new-ID re-register and additive migration; asks for later F06/F09/UAT/release follow-up | DTO/privacy, distinct current people, historical attendance, REPEATABLE READ owner+summary/pages, stable ordering, UI/restart/race tests; requests evidence CI-status update |
| Feature CI | [45825030762](https://github.com/JeffMerry/reg-me-up/actions/runs/45825030762), test merge `f61e4300442ebfe6d8b2bd0a391a3f81dbdc54cd`:55 unit/58 integration/43 browser plus Docker, as recorded in the actual review | [46616548381](https://github.com/JeffMerry/reg-me-up/actions/runs/46616548381), reviewed head test merge `7b3a483`:93/137/100 plus Docker, actual review/logs |
| Staging merge / time | `bd8bf1a97a53e30eaa60a5a0a689b13af0e0f149`,26Nov13:31:01 | `8cf53222d6a5fccec9476894f1d86209ba87eef4`,1Dec09:51:02 |
| Main release history | Historical D2 release PR71/main `c5a6b1dc72f5e83de6ea1437f6fe94c6705ac0fa`,27Nov16:46:39; Final release still pending | Not in observed main; Final #75 pending |
| Latest integrated result | C78 re-executes F05/cross-feature selections; [verification](verification.md) | C78 re-executes F08 and Final journey; F10 QA PR78 merge `7d735ec` |

## Participation and review in both directions

Two historical samples authored by JeffMerry do not represent the whole team's contribution. THN4 authored F09 [PR66](https://github.com/JeffMerry/reg-me-up/pull/66); JeffMerry requested evidence/README corrections at `0dd4800`, then approved `65e4753` on27Nov08:58:48 after both were corrected. Merge `40a4db213ece980c2f6313a9e68c3ed8a6300447` occurred27Nov09:00:11. THN4 also authored QA/F10 PR78, whose plan COMMENTED review and final [JeffMerry APPROVED6152288871](https://github.com/JeffMerry/reg-me-up/pull/78#pullrequestreview-6152288871),2Dec14:01:37 on `ead682c`, precede staging merge `7d735ec` at14:13:39. That approval explicitly leaves independent UAT separate.

Final main-release PR, deployment run/image/revision and submitted version are PENDING #75/#74. Complete those fields from real release history in [handoff](handoff.md), rather than pretending a feature approval proves release acceptance.
