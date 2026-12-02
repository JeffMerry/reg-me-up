import { expect, test, type Page } from '@playwright/test';
import { randomUUID } from 'node:crypto';
import argon2 from 'argon2';
import pg from 'pg';
import { verifyTestDatabase } from '../server/src/test-db-safety.js';

const password = 'synthetic-report-browser-password';
let owner: string, participant: string, eventId: string, registrationId: string, extra: string[];
async function database<T>(operation: (client: pg.Client) => Promise<T>): Promise<T> {
  if (process.env.NODE_ENV !== 'test' || !process.env.TEST_DATABASE_URL || !process.env.E2E_APP_DATABASE_URL || process.env.DATABASE_URL !== process.env.TEST_DATABASE_URL) throw new Error('Separate guarded test DB required');
  const app = new pg.Client({ connectionString: process.env.E2E_APP_DATABASE_URL }), db = new pg.Client({ connectionString: process.env.TEST_DATABASE_URL });
  try { await app.connect(); await db.connect(); await verifyTestDatabase(app, db); return await operation(db); }
  finally { await Promise.allSettled([app.end(), db.end()]); }
}
test.beforeEach(async () => {
  owner = randomUUID(); participant = randomUUID(); eventId = randomUUID(); registrationId = randomUUID(); extra = [];
  const hash = await argon2.hash(password);
  await database(async db => {
    await db.query(`INSERT INTO users(id,email,password_hash,display_name,role) VALUES($1::uuid,$1::text||'@f08.test',$3,'Report Owner','ORGANIZER'),($2::uuid,$2::text||'@f08.test',$3,'Report Student','PARTICIPANT')`, [owner, participant, hash]);
    await db.query(`INSERT INTO events(id,organizer_id,title,starts_at,ends_at,location,capacity,publication_status) VALUES($1,$2,'Attendance workshop',now()-interval '1 hour',now()+interval '1 hour','Test lab',60,'PUBLISHED')`, [eventId, owner]);
    await db.query(`INSERT INTO registrations(id,event_id,participant_id,status,registered_at) VALUES($1,$2,$3,'ACTIVE',now()-interval '2 hours')`, [registrationId, eventId, participant]);
  });
});
test.afterEach(async () => {
  await database(async db => {
    await db.query('DELETE FROM attendance WHERE registration_id IN (SELECT id FROM registrations WHERE event_id=$1::uuid)', [eventId]);
    await db.query('DELETE FROM registrations WHERE event_id=$1::uuid', [eventId]);
    await db.query('DELETE FROM events WHERE id=$1::uuid AND organizer_id=$2::uuid', [eventId, owner]);
    const ids = [owner, participant, ...extra];
    await db.query("DELETE FROM sessions WHERE sess->>'userId'=ANY($1::text[])", [ids]); await db.query('DELETE FROM users WHERE id=ANY($1::uuid[])', [ids]);
  });
});
async function login(page: Page, id = owner) {
  await page.goto('/login'); await page.getByLabel('Email').fill(`${id}@f08.test`); await page.getByLabel('Password').fill(password); await page.getByRole('button', { name: 'Log in', exact: true }).click();
  await expect(page).toHaveURL(id === owner ? '/organizer/events' : '/events');
}
const path = () => `/organizer/events/${eventId}/report`;
const route = () => `**/api/organizer/events/${eventId}/report*`;
const roster = (page: Page) => page.getByRole('list', { name: 'Report participants' });
async function open(page: Page) { await login(page); await page.goto(path()); await expect(roster(page)).toBeVisible(); }

test('My Events entry, real check-in, refreshed report, reload and Back read persisted values', async ({ page }) => {
  await login(page); await page.getByRole('button', { name: /^Manage / }).filter({ visible: true }).click(); await page.getByRole('link', { name: 'Attendance report', exact: true }).filter({ visible: true }).click();
  await expect(page).toHaveURL(path()); await expect(roster(page)).toContainText('Not checked in');
  await page.goto(`/organizer/events/${eventId}/check-ins`);
  page.once('dialog', dialog => dialog.accept()); await page.getByRole('button', { name: 'Check in Report Student', exact: true }).click();
  await expect(page.getByText('Active registrations: 1 · Checked in: 1', { exact: true })).toBeVisible();
  await page.goBack(); await expect(roster(page)).toContainText('Checked in:');
  await expect(page.getByText('Attended', { exact: true })).toBeVisible();
  const persisted = await database(db => db.query('SELECT checked_in_at FROM attendance WHERE registration_id=$1', [registrationId]));
  await expect(roster(page).locator('time')).toHaveAttribute('datetime', persisted.rows[0].checked_in_at.toISOString());
  await page.reload(); await expect(roster(page).locator('time')).toHaveAttribute('datetime', persisted.rows[0].checked_in_at.toISOString());
});
test('read failure clears old private values, retry recovers and empty differs from failed read', async ({ page }) => {
  await open(page); await page.route(route(), r => r.fulfill({ status: 500, json: {} }));
  await page.getByRole('button', { name: 'Refresh report' }).click(); await expect(page.getByRole('alert')).toHaveText('Unable to load the attendance report.');
  await expect(roster(page)).toHaveCount(0); await expect(page.getByText('0 people', { exact: true })).toHaveCount(0);
  await page.unroute(route()); await page.getByRole('button', { name: 'Try again' }).click(); await expect(roster(page)).toContainText('Report Student');
  await database(db => db.query('DELETE FROM registrations WHERE event_id=$1', [eventId]));
  await page.getByRole('button', { name: 'Refresh report' }).click(); await expect(page.getByText('No registrations yet.', { exact: true })).toBeVisible();
});
for (const status of [401, 403, 404, 422]) test(`refresh ${status} clears private report and gives the correct state`, async ({ page }) => {
  await open(page); await page.route(route(), r => r.fulfill({ status, json: { error: {} } })); await page.getByRole('button', { name: 'Refresh report' }).click();
  if (status === 401) await expect(page).toHaveURL(`/login?returnTo=${encodeURIComponent(path())}`);
  else await expect(page.getByRole('alert')).toHaveText(status === 403 ? 'You do not have access to this report.' : status === 404 ? 'Event not found.' : 'Invalid report request.');
  await expect(page.getByText('Report Student', { exact: true })).toHaveCount(0);
  await expect(page.getByText('Attendance workshop', { exact: true })).toHaveCount(0);
});
test('anonymous deep link resumes after login and Participant cannot see the report', async ({ page }) => {
  await page.goto(path()); await expect(page).toHaveURL(`/login?returnTo=${encodeURIComponent(path())}`);
  await page.getByLabel('Email').fill(`${owner}@f08.test`); await page.getByLabel('Password').fill(password); await page.getByRole('button', { name: 'Log in', exact: true }).click();
  await expect(page).toHaveURL(path()); await expect(roster(page)).toBeVisible();
  await page.getByRole('button', { name: 'Log out', exact: true }).click(); await login(page, participant); await page.goto(path());
  await expect(page.getByRole('heading', { name: 'Access Denied', exact: true })).toBeVisible(); await expect(roster(page)).toHaveCount(0);
});
test('pagination preserves full summary across 21 distinct participants', async ({ page }) => {
  extra = Array.from({ length: 20 }, () => randomUUID());
  await database(async db => {
    const hash = (await db.query('SELECT password_hash FROM users WHERE id=$1', [participant])).rows[0].password_hash;
    await db.query(`INSERT INTO users(id,email,password_hash,display_name,role) SELECT id,id::text||'@f08.test',$2,'Tied participant','PARTICIPANT' FROM unnest($1::uuid[]) id`, [extra, hash]);
    await db.query(`INSERT INTO registrations(id,event_id,participant_id,status) SELECT id,$2,id,'ACTIVE' FROM unnest($1::uuid[]) id`, [extra, eventId]);
  });
  await open(page); await expect(roster(page).getByRole('listitem')).toHaveCount(20);
  await expect(page.getByRole('heading', { name: 'Participants (21 people)', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Next', exact: true }).click(); await expect(page.getByText('Page 2', { exact: true })).toBeVisible();
  await expect(roster(page).getByRole('listitem')).toHaveCount(1); await expect(page.getByRole('button', { name: 'Next', exact: true })).toBeDisabled();
  await page.getByRole('button', { name: 'Previous', exact: true }).click(); await expect(roster(page).getByRole('listitem')).toHaveCount(20);
});
for (const width of [320, 390, 1440]) test(`keyboard refresh and ${width}px layout`, async ({ page }) => {
  await page.setViewportSize({ width, height: 900 }); await open(page);
  const refresh = page.getByRole('button', { name: 'Refresh report' }); await refresh.focus(); await page.keyboard.press('Enter'); await expect(roster(page)).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.screenshot({ path: `tmp/f08-report-${width}.png`, fullPage: true });
});
test('pending and delayed response from a previous page cannot restore private report after navigation', async ({ page }) => {
  await login(page); let release!: () => void, seen!: () => void;
  const gate = new Promise<void>(resolve => { release = resolve; }), ready = new Promise<void>(resolve => { seen = resolve; });
  await page.route(route(), async r => { const response = await r.fetch(); seen(); await gate; try { await r.fulfill({ response }); } catch { /* request aborted on navigation */ } });
  try {
    await page.goto(path()); await ready; await expect(page.getByRole('status').filter({ hasText: 'Loading attendance report' })).toBeVisible();
    await page.getByRole('link', { name: 'My Events', exact: true }).filter({ visible: true }).last().click();
    release(); await expect(page).toHaveURL('/organizer/events'); await expect(roster(page)).toHaveCount(0);
  } finally { release(); }
});
