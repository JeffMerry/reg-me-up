# Two actual automated test excerpts and TDD evidence

2 December 2026. Source: `server/tests/integration/reports.test.ts` as present in reviewed runtime head `ead682c7c77fcddbbbf14e59b543e474c7281efc` and staging `7d735ec`. The code blocks below are copied exactly from that file by the document compiler, not invented pseudocode. [C78 verification](verification.md) records the actual CI checkout/run and137 integration PASS. This compilation does not claim a new focused test execution.

## Relevant real setup

`fixture()` creates an owner-controlled published event in PostgreSQL. `registration()` inserts persisted ACTIVE/CANCELLED histories for test-owned synthetic UUID users. `login()` performs real csrf/login HTTP requests to the Express app and captures its session cookie/token; it does not fake identity. The common setup below rejects missing URLs and verifies live app/test identity and marker before writing fixtures. `start()` serves `createApp` with that real Prisma/pool on an ephemeral loopback port. Teardown removes only the suite-owned events/users/sessions in FK order.

```typescript
beforeAll(async () => {
  if (!process.env.DATABASE_URL || !process.env.TEST_DATABASE_URL) throw new Error('Separate guarded databases required');
  const app = new pg.Client({ connectionString: process.env.DATABASE_URL }), db = new pg.Client({ connectionString: process.env.TEST_DATABASE_URL });
  try { await app.connect(); await db.connect(); await verifyTestDatabase(app, db); safe = true; }
  finally { await Promise.allSettled([app.end(), db.end()]); }
  pool = new pg.Pool({ connectionString: process.env.TEST_DATABASE_URL });
  prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.TEST_DATABASE_URL }) });
  const hash = await argon2.hash(password);
  for (const id of ids) await prisma.user.create({ data: { id, email: `${id}@f08.test`, passwordHash: hash, displayName: 'Tied name', role: id === owner || id === outsider ? 'ORGANIZER' : id === instructor ? 'INSTRUCTOR' : 'PARTICIPANT' } });
  await start();
});
```

The password literal in the test is synthetic fixture-only; no real credential or environment value is reproduced here. Tests need prepared separate guarded databases and an actual local HTTP listener. Setup failure is BLOCKED/FAIL, not domain RED.

## Domain rule: distinct people after repeated history

FR09, BR10, S3-F08-AC01/02 and S3-T08-01/02. P1 cancelled twice then ACTIVE+attendance; P2 cancelled twice; P3 ACTIVE. Expected2 registered/1 cancelled/1 attended, exactly3 people. The persisted timestamp and participant identity must match the response.

```typescript
  it('counts distinct people after repeated cancellation and re-registration', async () => {
    const event = await fixture();
    for (const id of students.slice(0, 2)) { await registration(event.id, id, 'CANCELLED'); await registration(event.id, id, 'CANCELLED'); }
    const active = await registration(event.id, students[0]); await registration(event.id, students[2]);
    const time = new Date('2030-01-01T01:02:03.456Z');
    await prisma.attendance.create({ data: { registrationId: active.id, checkedInBy: owner, checkedInAt: time } });
    const response = await report(event.id, await login(owner)); expect(response.status).toBe(200);
    const result = await response.json();
    expect(result.data.summary).toEqual({ registered: 2, cancelled: 1, attended: 1, unit: 'people' });
    expect(result.meta.total).toBe(3); expect(result.data.participants).toHaveLength(3);
    expect(result.data.participants.find((p: any) => p.participantId === students[0])).toEqual({ participantId: students[0], displayName: 'Tied name', currentStatus: 'ACTIVE', attended: true, checkedInAt: time.toISOString() });
  });
```

Command for the prepared guarded environment:

```text
npm exec --workspace server -- vitest run tests/integration/reports.test.ts -t "counts distinct people"
```

Actual TDD history: RED `06fc198` deliberately retained registration-level grouping in a working authenticated route; HTTP200 but cancelled4 instead of1 (1 failed/4 skipped). GREEN `27e10b9` groups by participant, preserves histories and passes the same selected assertion. The [original RED output](../evidence/f08/red.log), [9-case GREEN output](../evidence/f08/green.log) and [original feature provenance](../sprints/sprint-3/f-08-evidence.md) retain dates/counts/limits. C78 re-executes the whole reports suite within137 integration PASS. The intermediate RED scaffold was never presented as a released product.

## Access restriction: real HTTP roles/owner/DTO and no writes

BR05, NFR01, S3-F08-AC04 / S3-T08-04. The owner positive control and assigned Instructor fixture ensure the denials are about real role/ownership, not absent resources. Anonymous401, Participant/Instructor403, other owner404 and invalid input422 are checked. The saved event/registration/assignment state and attendance count must remain unchanged.

```typescript
  it('enforces roles, ownership, strict input and exact DTO allowlists without changing source rows', async () => {
    const event = await fixture(), row = await registration(event.id, students[0]), own = await login(owner);
    await prisma.instructorAssignment.create({ data: { eventId: event.id, instructorId: instructor } });
    const before = { event: await prisma.event.findUnique({ where: { id: event.id } }), rows: await prisma.registration.findMany({ where: { eventId: event.id } }), assignments: await prisma.instructorAssignment.findMany({ where: { eventId: event.id } }) };
    expect((await report(event.id)).status).toBe(401);
    for (const id of [students[0], instructor]) expect((await report(event.id, await login(id))).status).toBe(403);
    const denied = await report(event.id, await login(outsider)); expect(denied.status).toBe(404); expect(JSON.stringify(await denied.json())).not.toContain(event.title);
    expect((await report(randomUUID(), own)).status).toBe(404);
    for (const q of ['?page=0', '?pageSize=101', '?page=1.5', '?page=1&page=2', '?other=1', '?page=9007199254740992']) expect((await report(event.id, own, q)).status).toBe(422);
    expect((await report('invalid', own)).status).toBe(422);
    const response = await report(event.id, own); expect(response.headers.get('cache-control')).toContain('no-store');
    const dto = await response.json(); expect(Object.keys(dto).sort()).toEqual(['data', 'meta']); expect(Object.keys(dto.data).sort()).toEqual(['event', 'participants', 'summary']);
    expect(Object.keys(dto.data.event).sort()).toEqual(['endsAt', 'id', 'startsAt', 'title']);
    expect(Object.keys(dto.data.participants[0]).sort()).toEqual(['attended', 'checkedInAt', 'currentStatus', 'displayName', 'participantId']);
    expect(JSON.stringify(dto)).not.toContain(row.id);
    expect({ event: await prisma.event.findUnique({ where: { id: event.id } }), rows: await prisma.registration.findMany({ where: { eventId: event.id } }), assignments: await prisma.instructorAssignment.findMany({ where: { eventId: event.id } }) }).toEqual(before);
    expect(await prisma.attendance.count({ where: { registration: { eventId: event.id } } })).toBe(0);
  });
```

```text
npm exec --workspace server -- vitest run tests/integration/reports.test.ts -t "enforces roles, ownership"
```

The exact DTO fields/no-store and absence of the private registration ID are asserted alongside safe non-owner denial. This access case passed in the F08 selections and C78 full integration; it is not claimed as a separate invented TDD failure cycle. Human/deployed acceptance remains pending in [handoff](handoff.md). Include these short actual excerpts, setup explanation and readable execution counts directly inside the Final PDF, not just file hyperlinks.
