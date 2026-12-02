import { expect, test, type Page } from '@playwright/test';
import { randomUUID } from 'node:crypto';
import argon2 from 'argon2';
import pg from 'pg';
import { verifyTestDatabase } from '../server/src/test-db-safety.js';

const password = 'synthetic-final-qa-password';
let ownerId: string, participantId: string, eventId: string, title: string;

async function database<T>(operation: (client: pg.Client) => Promise<T>): Promise<T> {
  if (process.env.NODE_ENV !== 'test' || !process.env.TEST_DATABASE_URL || !process.env.E2E_APP_DATABASE_URL || process.env.DATABASE_URL !== process.env.TEST_DATABASE_URL) {
    throw new Error('Separate guarded application and test databases required');
  }
  const app = new pg.Client({ connectionString: process.env.E2E_APP_DATABASE_URL });
  const db = new pg.Client({ connectionString: process.env.TEST_DATABASE_URL });
  try {
    await app.connect(); await db.connect(); await verifyTestDatabase(app, db);
    return await operation(db);
  } finally { await Promise.allSettled([app.end(), db.end()]); }
}

async function login(page: Page, id: string) {
  await page.goto('/login');
  await page.getByLabel('Email').fill(`${id}@final-qa.test`);
  await page.getByLabel('Password').fill(password);
  await page.getByRole('button', { name: 'Log in', exact: true }).click();
  await expect(page).toHaveURL(id === ownerId ? '/organizer/events' : '/events');
}

test.beforeEach(async () => {
  ownerId = randomUUID(); participantId = randomUUID(); eventId = randomUUID();
  title = `Final acceptance ${eventId.slice(0, 8)}`;
  const hash = await argon2.hash(password);
  await database(async db => {
    await db.query(`INSERT INTO users(id,email,password_hash,display_name,role)
      VALUES($1::uuid,$1::text||'@final-qa.test',$3,'Final QA Owner','ORGANIZER'),
            ($2::uuid,$2::text||'@final-qa.test',$3,'Final QA Participant','PARTICIPANT')`, [ownerId, participantId, hash]);
    await db.query(`INSERT INTO events(id,organizer_id,title,starts_at,ends_at,location,capacity,publication_status)
      VALUES($1,$2,$3,now()+interval '1 hour',now()+interval '2 hours','Synthetic QA room',1,'PUBLISHED')`, [eventId, ownerId, title]);
  });
});

test.afterEach(async () => {
  await database(async db => {
    await db.query('DELETE FROM attendance WHERE registration_id IN (SELECT id FROM registrations WHERE event_id=$1::uuid)', [eventId]);
    await db.query('DELETE FROM registrations WHERE event_id=$1::uuid', [eventId]);
    await db.query('DELETE FROM events WHERE id=$1::uuid AND organizer_id=$2::uuid', [eventId, ownerId]);
    await db.query("DELETE FROM sessions WHERE sess->>'userId'=ANY($1::text[])", [[ownerId, participantId]]);
    await db.query('DELETE FROM users WHERE id=ANY($1::uuid[])', [[ownerId, participantId]]);
  });
});

for (const width of [320, 390, 1440]) test(`integrates register → cancel → re-register → owner check-in → unique-person report at ${width}px`, async ({ page }, testInfo) => {
  await page.setViewportSize({ width, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/login');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'RegMeUp' })).toBeFocused();
  const focusStyle = await page.getByRole('link', { name: 'RegMeUp' }).evaluate(element => {
    const style = getComputedStyle(element);
    return { width: style.outlineWidth, style: style.outlineStyle };
  });
  expect(focusStyle).toEqual({ width: '3px', style: 'solid' });

  await login(page, participantId);
  await page.goto(`/events/${eventId}`);
  await expect(page.getByRole('heading', { name: title, exact: true })).toBeVisible();
  const firstRegistration = page.waitForResponse(response => response.request().method() === 'POST' && new URL(response.url()).pathname === `/api/events/${eventId}/registrations`);
  await page.getByRole('button', { name: 'Register', exact: true }).click();
  const firstResponse = await firstRegistration;
  expect(firstResponse.status()).toBe(201);
  const oldRegistrationId = (await firstResponse.json()).data.id as string;
  await expect(page.getByText('You are registered.', { exact: false })).toBeVisible();

  await page.goto(`/my-registrations?registrationId=${oldRegistrationId}`);
  const dialog = page.getByRole('dialog', { name: 'Registration details' });
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button', { name: 'Cancel registration', exact: true }).click();
  const confirmation = page.getByRole('dialog', { name: 'Cancel registration?' });
  const cancellation = page.waitForResponse(response => response.request().method() === 'POST' && new URL(response.url()).pathname === `/api/me/registrations/${oldRegistrationId}/cancel`);
  await confirmation.getByRole('button', { name: 'Confirm cancellation', exact: true }).click();
  expect((await cancellation).status()).toBe(200);
  await expect(dialog.getByText('CANCELLED', { exact: true })).toBeVisible();

  await dialog.getByRole('link', { name: 'View event', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Register', exact: true })).toBeEnabled();
  const secondRegistration = page.waitForResponse(response => response.request().method() === 'POST' && new URL(response.url()).pathname === `/api/events/${eventId}/registrations`);
  await page.getByRole('button', { name: 'Register', exact: true }).click();
  const secondResponse = await secondRegistration;
  expect(secondResponse.status()).toBe(201);
  const currentRegistrationId = (await secondResponse.json()).data.id as string;
  expect(currentRegistrationId).not.toBe(oldRegistrationId);
  expect(await database(async db => (await db.query('SELECT status FROM registrations WHERE event_id=$1::uuid ORDER BY status', [eventId])).rows.map(row => row.status))).toEqual(['ACTIVE', 'CANCELLED']);

  // The fixture now represents the live check-in window after the pre-event cancel/re-register journey.
  await database(db => db.query('UPDATE events SET starts_at=now()-interval \'1 minute\',ends_at=now()+interval \'1 hour\' WHERE id=$1::uuid', [eventId]));
  if (width < 768) await page.getByRole('button', { name: 'Toggle navigation' }).click();
  await page.getByRole('button', { name: 'Log out', exact: true }).click();
  await expect(page).toHaveURL('/events');
  await login(page, ownerId);
  await page.goto(`/organizer/events/${eventId}/check-ins`);
  await expect(page.getByRole('heading', { name: 'Event check-in', exact: true })).toBeVisible();
  const checkIn = page.waitForResponse(response => response.request().method() === 'POST' && new URL(response.url()).pathname === `/api/organizer/events/${eventId}/registrations/${currentRegistrationId}/check-in`);
  page.once('dialog', dialog => dialog.accept());
  await page.getByRole('button', { name: 'Check in Final QA Participant', exact: true }).click();
  const checkInResponse = await checkIn;
  expect(checkInResponse.status()).toBe(201);
  const attendance = (await checkInResponse.json()).data;
  await expect(page.getByText('Active registrations: 1 · Checked in: 1', { exact: true })).toBeVisible();

  const csrfResponse = await page.request.get('/api/auth/csrf');
  expect(csrfResponse.status()).toBe(200);
  const headers = { Origin: 'http://127.0.0.1:43171', 'X-CSRF-Token': (await csrfResponse.json()).data.csrfToken };
  const repeat = await page.request.post(`/api/organizer/events/${eventId}/registrations/${currentRegistrationId}/check-in`, { headers, data: {} });
  expect(repeat.status()).toBe(200);
  expect((await repeat.json()).data).toEqual(attendance);
  const oldAttempt = await page.request.post(`/api/organizer/events/${eventId}/registrations/${oldRegistrationId}/check-in`, { headers, data: {} });
  expect(oldAttempt.status()).toBe(409);
  expect((await oldAttempt.json()).error.code).toBe('REGISTRATION_INELIGIBLE');
  await page.reload();
  await expect(page.getByText('Active registrations: 1 · Checked in: 1', { exact: true })).toBeVisible();

  await page.goto(`/organizer/events/${eventId}/report`);
  await expect(page.getByText('Registered (current)', { exact: true })).toBeVisible();
  await expect(page.getByText('1 people', { exact: true })).toHaveCount(2);
  await expect(page.getByText('0 people', { exact: true })).toBeVisible();
  await expect(page.getByRole('list', { name: 'Report participants' })).toContainText('Final QA Participant');
  await expect(page.getByRole('list', { name: 'Report participants' })).toContainText('Status: ACTIVE');
  await expect(page.getByRole('list', { name: 'Report participants' })).toContainText('Checked in:');
  await expect(page.getByRole('list', { name: 'Report participants' }).locator('time')).toHaveAttribute('datetime', attendance.checkedInAt);
  await page.reload();
  await expect(page.getByRole('list', { name: 'Report participants' }).locator('time')).toHaveAttribute('datetime', attendance.checkedInAt);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.screenshot({ path: testInfo.outputPath(`final-report-${width}.png`), fullPage: true });
  await testInfo.attach('attendance-evidence', { body: JSON.stringify({ eventId, ownerId, participantId, oldRegistrationId, currentRegistrationId, attendance, statuses: { created: checkInResponse.status(), repeat: repeat.status(), cancelledId: oldAttempt.status() } }, null, 2), contentType: 'application/json' });

  const records = await database(async db => (await db.query(`SELECT r.id,r.status,a.registration_id AS attendance_registration_id,a.checked_in_by,
      e.capacity,e.version
    FROM registrations r JOIN events e ON e.id=r.event_id
    LEFT JOIN attendance a ON a.registration_id=r.id
    WHERE r.event_id=$1::uuid ORDER BY r.status`, [eventId])).rows);
  expect(records).toHaveLength(2);
  expect(records.find(row => row.id === oldRegistrationId)).toMatchObject({ status: 'CANCELLED', attendance_registration_id: null, capacity: 1, version: 0 });
  expect(records.find(row => row.id === currentRegistrationId)).toMatchObject({ status: 'ACTIVE', attendance_registration_id: currentRegistrationId, checked_in_by: ownerId, capacity: 1, version: 0 });
});
