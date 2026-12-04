# Automated test cards and actual excerpts

Source: [reports.test.ts on main](https://github.com/JeffMerry/reg-me-up/blob/main/server/tests/integration/reports.test.ts), main `614fc2d5f162424861d4fd1a0f5cfcbed7871e25`. Release [run 46932263482](https://github.com/JeffMerry/reg-me-up/actions/runs/46932263482) passed 137 integration tests.

## Shared setup

| Component | Actual setup |
|---|---|
| Databases | Separate application/test PostgreSQL databases, live identity check and test guard |
| Accounts | Synthetic owner, other Organizer, Instructor and Participants |
| HTTP | Express app with real Prisma/pool; authenticated requests use real CSRF/login |
| Cleanup | Suite-owned records only, removed in FK order |

## Domain card — distinct people

FR09 / BR10 / S3-F08-AC01–02 / S3-T08-01–02.

| Step | Data / operation | Expected / actual |
|---|---|---|
| Arrange | P1: CANCELLED ×2 → ACTIVE + attendance; P2: CANCELLED ×2; P3: ACTIVE | 3 distinct people |
| Act | Owner requests the event report | HTTP 200 |
| Assert | Summary, participant count and saved timestamp | Registered 2 / Cancelled 1 / Attended 1; total 3 — PASS |

Actual assertions, [lines77–78](https://github.com/JeffMerry/reg-me-up/blob/main/server/tests/integration/reports.test.ts#L77):

```typescript
expect(result.data.summary).toEqual({ registered: 2, cancelled: 1, attended: 1, unit: 'people' });
expect(result.meta.total).toBe(3); expect(result.data.participants).toHaveLength(3);
```

| TDD checkpoint | Result |
|---|---|
| RED `06fc198` | HTTP 200; Cancelled 4 instead of 1; 1 failed / 4 skipped |
| GREEN `27e10b9` | Group by participant; selected test PASS, then F08 suite 9/9 |
| Original output | [RED](https://github.com/JeffMerry/reg-me-up/blob/main/docs/evidence/f08/red.log), [GREEN](https://github.com/JeffMerry/reg-me-up/blob/main/docs/evidence/f08/green.log) |

## Access card — roles, owner and DTO

BR05 / NFR01 / S3-F08-AC04 / S3-T08-04.

| Caller / condition | Expected | Actual |
|---|---|---|
| Anonymous | 401 | PASS |
| Participant / assigned Instructor | 403 / 403 | PASS |
| Other Organizer | 404, no private title | PASS |
| Owner | 200; exact DTO fields; no-store | PASS |
| Invalid input / source records | 422; records and attendance count unchanged | PASS |

Actual assertions, [lines97–98](https://github.com/JeffMerry/reg-me-up/blob/main/server/tests/integration/reports.test.ts#L97):

```typescript
expect((await report(event.id)).status).toBe(401);
for (const id of [students[0], instructor]) expect((await report(event.id, await login(id))).status).toBe(403);
```

## Reproduce the selections

| Selection | Command |
|---|---|
| Domain | `npm exec --workspace server -- vitest run tests/integration/reports.test.ts -t "counts distinct people"` |
| Access | `npm exec --workspace server -- vitest run tests/integration/reports.test.ts -t "enforces roles, ownership"` |

Use the prepared guarded test environment. These commands describe reproduction; this documentation update did not rerun tests. Full source retains the timestamp, DTO and no-write assertions beyond the selected lines.
