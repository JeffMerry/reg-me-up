import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { randomUUID } from 'node:crypto';
import type { Server } from 'node:http';
import { spawn, type ChildProcess } from 'node:child_process';
import { createServer } from 'node:net';
import { setTimeout as delay } from 'node:timers/promises';
import pg from 'pg';
import argon2 from 'argon2';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../../generated/prisma/client.js';
import { createApp } from '../../src/app.js';
import { verifyTestDatabase } from '../../src/test-db-safety.js';

const owner = randomUUID(), outsider = randomUUID(), instructor = randomUUID();
const students = Array.from({ length: 81 }, () => randomUUID());
const ids = [owner, outsider, instructor, ...students];
const password = 'synthetic-f08-only-password', origin = 'http://localhost:5173';
let prisma: PrismaClient, pool: pg.Pool, server: Server, base: string, safe = false;
type Session = { cookie: string; token: string };
async function request(path: string, session?: Session, method = 'GET', body?: unknown) {
  return fetch(base + path, { method, headers: { ...(session ? { Cookie: session.cookie, 'X-CSRF-Token': session.token } : {}), ...(body ? { Origin: origin, 'Content-Type': 'application/json' } : {}) }, ...(body ? { body: JSON.stringify(body) } : {}) });
}
async function login(id: string): Promise<Session> {
  const r = await request('/api/auth/csrf');
  const initial = { cookie: r.headers.get('set-cookie')!.split(';')[0], token: (await r.json()).data.csrfToken };
  const result = await request('/api/auth/login', initial, 'POST', { email: `${id}@f08.test`, password });
  expect(result.status).toBe(200);
  return { cookie: result.headers.get('set-cookie')!.split(';')[0], token: (await result.json()).data.csrfToken };
}
async function start() {
  server = createApp(async () => {}, { config: { nodeEnv: 'test', port: 3000, databaseUrl: process.env.TEST_DATABASE_URL!, sessionSecret: 'synthetic-f08-session-secret-123456', appOrigin: origin }, pool, prisma }).listen(0, '127.0.0.1');
  await new Promise<void>(resolve => server.once('listening', resolve));
  const address = server.address(); if (!address || typeof address === 'string') throw new Error('Missing port');
  base = `http://127.0.0.1:${address.port}`;
}
const report = (id: string, session?: Session, query = '') => request(`/api/organizer/events/${id}/report${query}`, session);
async function fixture(capacity = 60) {
  return prisma.event.create({ data: { organizerId: owner, title: 'Private F08 event', location: 'Test room', startsAt: new Date(Date.now() - 3600000), endsAt: new Date(Date.now() + 3600000), capacity, publicationStatus: 'PUBLISHED' } });
}
async function registration(eventId: string, participantId: string, status = 'ACTIVE') {
  return prisma.registration.create({ data: { eventId, participantId, status, ...(status === 'CANCELLED' ? { cancelledAt: new Date() } : {}) } });
}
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
afterAll(async () => {
  if (server) await new Promise<void>(resolve => server.close(() => resolve()));
  if (safe && prisma) {
    const where = { event: { organizerId: owner } };
    await prisma.attendance.deleteMany({ where: { registration: where } });
    await prisma.instructorAssignment.deleteMany({ where });
    await prisma.registration.deleteMany({ where });
    await prisma.event.deleteMany({ where: { organizerId: owner } });
    await pool.query("DELETE FROM sessions WHERE sess->>'userId'=ANY($1::text[])", [ids]);
    await prisma.user.deleteMany({ where: { id: { in: ids } } });
  }
  await Promise.allSettled([pool?.end(), prisma?.$disconnect()]);
});

describe('F08 persisted owner report', () => {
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
  it('returns empty reports and preserves whole-event totals outside the last page', async () => {
    const event = await fixture(), session = await login(owner);
    const empty = await (await report(event.id, session)).json();
    expect(empty.data.summary).toEqual({ registered: 0, cancelled: 0, attended: 0, unit: 'people' }); expect(empty.meta.total).toBe(0); expect(empty.data.participants).toEqual([]);
    for (const id of students.slice(0, 21)) { await registration(event.id, id, 'CANCELLED'); await registration(event.id, id); }
    const first = await (await report(event.id, session)).json(), second = await (await report(event.id, session, '?page=2')).json();
    expect(first.data.participants).toHaveLength(20); expect(second.data.participants).toHaveLength(1);
    const actual = [...first.data.participants, ...second.data.participants].map((p: any) => p.participantId);
    expect(actual).toEqual(students.slice(0, 21).sort()); expect(new Set(actual).size).toBe(21);
    const beyond = await (await report(event.id, session, '?page=99')).json();
    expect(beyond.data.participants).toEqual([]); expect(beyond.meta).toEqual({ page: 99, pageSize: 20, total: 21 }); expect(beyond.data.summary).toEqual(first.data.summary);
  });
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
  it('reads real check-in and persisted values after application restart', async () => {
    const event = await fixture(), row = await registration(event.id, students[0]), session = await login(owner);
    expect((await (await report(event.id, session)).json()).data.summary.attended).toBe(0);
    expect((await request(`/api/organizer/events/${event.id}/registrations/${row.id}/check-in`, session, 'POST', {})).status).toBe(201);
    const saved = await (await report(event.id, session)).json(); expect(saved.data.summary.attended).toBe(1);
    await new Promise<void>(resolve => server.close(() => resolve())); await start();
    expect(await (await report(event.id, session)).json()).toEqual(saved);
    await pool.query("UPDATE sessions SET expire=now()-interval '1 minute' WHERE sess->>'userId'=$1", [owner]);
    expect((await report(event.id, session)).status).toBe(401);
  });
  it('keeps legacy attendance history and displays the earliest persisted timestamp once', async () => {
    const event = await fixture(100), old = await registration(event.id, students[0], 'CANCELLED'), current = await registration(event.id, students[0]);
    const times = ['2030-01-01T03:00:00.000Z', '2030-01-01T01:00:00.000Z'];
    for (const [i, row] of [old, current].entries()) await prisma.attendance.create({ data: { registrationId: row.id, checkedInAt: new Date(times[i]), checkedInBy: owner } });
    const dto = await (await report(event.id, await login(owner))).json();
    expect(dto.data.summary).toEqual({ registered: 1, cancelled: 0, attended: 1, unit: 'people' }); expect(dto.data.participants[0].checkedInAt).toBe(times[1]);
    expect(await prisma.attendance.count({ where: { registration: { eventId: event.id } } })).toBe(2);
  });
  it.each(['cancellation', 'check-in'])('keeps the authorized snapshot during concurrent committed %s', async action => {
    const event = await fixture(), row = await registration(event.id, students[0]), session = await login(owner);
    let reached!: () => void, release!: () => void;
    const ready = new Promise<void>(resolve => { reached = resolve; }), gate = new Promise<void>(resolve => { release = resolve; });
    // A test-only query extension pauses after a real owner SELECT establishes the
    // PostgreSQL snapshot. No HTTP test hook or replacement query results exist.
    const paused = prisma.$extends({ query: { event: { async findFirst({ args, query }) {
      const result = await query(args);
      if (args.where?.id === event.id) { reached(); await gate; }
      return result;
    } } } });
    const app = createApp(async () => {}, { config: { nodeEnv: 'test', port: 3000, databaseUrl: process.env.TEST_DATABASE_URL!, sessionSecret: 'synthetic-f08-session-secret-123456', appOrigin: origin }, pool, prisma: paused as unknown as PrismaClient }).listen(0, '127.0.0.1');
    await new Promise<void>(resolve => app.once('listening', resolve));
    const address = app.address(); if (!address || typeof address === 'string') throw new Error('Missing port');
    const pending = fetch(`http://127.0.0.1:${address.port}/api/organizer/events/${event.id}/report`, { headers: { Cookie: session.cookie } });
    try {
      await Promise.race([ready, delay(3000).then(() => { throw new Error('Owner SELECT never reached'); })]);
      if (action === 'cancellation') {
        await prisma.$transaction(async tx => {
          await tx.registration.update({ where: { id: row.id }, data: { status: 'CANCELLED', cancelledAt: new Date() } });
          await tx.registration.create({ data: { eventId: event.id, participantId: students[1], status: 'ACTIVE' } });
        });
      } else expect((await request(`/api/organizer/events/${event.id}/registrations/${row.id}/check-in`, session, 'POST', {})).status).toBe(201);
      release();
      const old = await (await pending).json();
      expect(old.data.summary).toEqual({ registered: 1, cancelled: 0, attended: 0, unit: 'people' }); expect(old.meta.total).toBe(1);
      expect(old.data.participants.map((p: any) => [p.participantId, p.currentStatus])).toEqual([[students[0], 'ACTIVE']]);
      const fresh = await (await report(event.id, session)).json();
      expect(fresh.data.summary).toEqual({ registered: 1, cancelled: action === 'cancellation' ? 1 : 0, attended: action === 'check-in' ? 1 : 0, unit: 'people' }); expect(fresh.meta.total).toBe(action === 'cancellation' ? 2 : 1);
      if (action === 'check-in') expect(fresh.data.participants[0].checkedInAt).not.toBeNull();
    } finally { release(); await pending; await new Promise<void>(resolve => app.close(() => resolve())); }
  });
  it('retrieves the saved report from a new OS process without reseeding', async () => {
    const event = await fixture(); await registration(event.id, students[0]);
    const expected = await (await report(event.id, await login(owner))).json();
    const probe = createServer(); await new Promise<void>(resolve => probe.listen(0, '127.0.0.1', resolve));
    const address = probe.address(); if (!address || typeof address === 'string') throw new Error('Missing port');
    await new Promise<void>(resolve => probe.close(() => resolve()));
    let child: ChildProcess | undefined;
    const previous = base;
    try {
      child = spawn(process.execPath, ['--import', 'tsx', 'src/index.ts'], { cwd: process.cwd(), env: { ...process.env, NODE_ENV: 'test', PORT: String(address.port), DATABASE_URL: process.env.TEST_DATABASE_URL!, APP_ORIGIN: origin, SESSION_SECRET: 'synthetic-f08-child-secret-12345678' }, stdio: 'ignore' });
      base = `http://127.0.0.1:${address.port}`;
      let ready = false;
      for (let i = 0; i < 100 && !ready; i++) { if (child.exitCode !== null) throw new Error('Child exited'); try { ready = (await fetch(base + '/api/ready')).ok; } catch { /* starting */ } if (!ready) await delay(100); }
      expect(ready).toBe(true);
      expect(await (await report(event.id, await login(owner))).json()).toEqual(expected);
    } finally { base = previous; if (child && child.exitCode === null) { child.kill(); await new Promise<void>(resolve => child!.once('exit', () => resolve())); } }
  }, 15000);
  it('does not truncate a legacy event roster at the new-publication capacity limit', async () => {
    const event = await fixture(100);
    await prisma.registration.createMany({ data: students.map(participantId => ({ eventId: event.id, participantId, status: 'ACTIVE' })) });
    const response = await report(event.id, await login(owner), '?pageSize=100'); expect(response.status).toBe(200);
    const dto = await response.json(); expect(dto.meta.total).toBe(81); expect(dto.data.summary.registered).toBe(81); expect(dto.data.participants).toHaveLength(81);
  });
});
