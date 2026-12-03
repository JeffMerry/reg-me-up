import { expect, test, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

// Serve the production bundle through Playwright routing: these presentation checks need no DB or local HTTP server.
test.beforeEach(async ({ page }) => {
  const root = resolve('client/dist');
  await page.route('**/*', async route => {
    const path = new URL(route.request().url()).pathname;
    if (path.startsWith('/api/')) return route.fallback();
    if (route.request().isNavigationRequest()) return route.fulfill({ contentType: 'text/html', body: readFileSync(resolve(root, 'index.html')) });
    if (/^\/assets\/[\w.-]+\.(js|css)$/.test(path)) return route.fulfill({ contentType: path.endsWith('.css') ? 'text/css' : 'text/javascript', body: readFileSync(resolve(root, path.slice(1))) });
    return route.fulfill({ status: 404, body: '' });
  });
});

// UI-only fixtures: real browser/React/CSS, mocked API. Persisted workflows remain in F04–F09/final acceptance.
const eventId = '90000000-0000-4000-8000-000000000001';
const registrationId = '90000000-0000-4000-8000-000000000002';
const title = 'Workshop on building better communities — a long event title for the responsive layout';
const event = { id: eventId, title, startsAt: '2020-11-14T05:48:00Z', endsAt: '2020-11-19T05:48:00Z', location: 'University workshop room — '.repeat(5), capacity: 10, remainingSeats: 9, activeRegistrationCount: 1, description: null, organizer: { displayName: 'UI fixture owner' } };
const registration = { id: registrationId, status: 'ACTIVE', registeredAt: '2020-11-13T08:07:00Z', cancelledAt: null, participant: { displayName: 'UI fixture participant' }, event };

async function mock(page: Page, role: 'ORGANIZER' | 'PARTICIPANT', mode: 'data' | 'error' | 'empty' = 'data') {
  await page.route('**/api/**', async route => {
    const path = new URL(route.request().url()).pathname;
    if (path === '/api/auth/me') return route.fulfill({ json: { data: { id: 'ui-only', displayName: 'UI fixture', role } } });
    if (path === '/api/auth/csrf') return route.fulfill({ json: { data: { csrfToken: 'ui-only' } } });
    if (path === '/api/me/registrations/' + registrationId) return route.fulfill({ json: { data: registration } });
    if (path === `/api/organizer/events/${eventId}/registrations`) return route.fulfill({ json: { data: { event, summary: { activeRegistrations: 1, capacity: 10, remainingSeats: 9 }, registrations: [{ id: registrationId, displayName: 'UI fixture participant', registeredAt: registration.registeredAt, status: registration.status }] }, meta: { page: 1, pageSize: 20, total: 1 } } });
    if (path === '/api/me/events' || path === '/api/me/registrations') {
      if (mode === 'error') return route.fulfill({ status: 500, json: {} });
      const data = mode === 'empty' ? [] : path.endsWith('events') ? [event, { ...event, id: registrationId, title: 'Full workshop', startsAt: '2099-01-01T00:00:00Z', endsAt: '2099-01-02T00:00:00Z', remainingSeats: 0 }, { ...event, id: '90000000-0000-4000-8000-000000000003', title: 'Available workshop', startsAt: '2099-01-01T00:00:00Z', endsAt: '2099-01-02T00:00:00Z' }] : [registration, { ...registration, id: '90000000-0000-4000-8000-000000000004', status: 'CANCELLED', cancelledAt: '2020-11-13T09:00:00Z' }];
      return route.fulfill({ json: { data, meta: { page: 1, pageSize: 20, total: data.length } } });
    }
    return route.fulfill({ status: 404, json: {} });
  });
}
async function fits(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
}

for (const width of [320, 390, 1440]) {
  test(`My Events actions, keyboard, dismissal and long content at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 }); await mock(page, 'ORGANIZER');
    await page.goto('/organizer/events');
    const manage = page.getByRole('button', { name: `Manage ${title}`, exact: true });
    await expect(manage).toBeVisible();
    for (const text of ['Closed', 'Full', 'Seats available']) await expect(page.getByText(text, { exact: true }).filter({ visible: true })).toBeVisible();
    await expect(page.getByText('Closed', { exact: true }).filter({ visible: true })).toHaveCSS('white-space', 'nowrap');
    await fits(page);
    await manage.focus(); await page.keyboard.press('Enter');
    const panel = page.getByRole('navigation', { name: `Actions for ${title}`, exact: true });
    await expect(manage).toHaveAttribute('aria-expanded', 'true');
    const first = panel.getByRole('link', { name: 'View registrations', exact: true });
    await expect(first).toBeFocused();
    for (const [path, name] of [['registrations', 'View registrations'], ['check-ins', 'Check-in'], ['report', 'Attendance report'], ['edit', 'Edit event'], ['instructor', 'Manage Instructor']]) await expect(panel.getByRole('link', { name, exact: true })).toHaveAttribute('href', `/organizer/events/${eventId}/${path}`);
    await page.screenshot({ path: `docs/evidence/final/automated-qa/f10-actions-${width}.png`, fullPage: true });
    await page.keyboard.press('ArrowDown'); await expect(panel.getByRole('link', { name: 'Check-in', exact: true })).toBeFocused();
    await page.keyboard.press('End'); await expect(panel.getByRole('link', { name: 'Manage Instructor', exact: true })).toBeFocused();
    await page.keyboard.press('Home'); await expect(first).toBeFocused();
    await page.keyboard.press('Tab'); await expect(panel.getByRole('link', { name: 'Check-in', exact: true })).toBeFocused();
    await page.keyboard.press('Escape'); await expect(panel).not.toBeVisible(); await expect(manage).toBeFocused();
    await manage.click(); await page.getByRole('heading', { name: 'My Events', exact: true }).click();
    await expect(panel).not.toBeVisible(); await expect(manage).toHaveAttribute('aria-expanded', 'false');
    const last = page.getByRole('button', { name: 'Manage Available workshop', exact: true });
    await last.scrollIntoViewIfNeeded(); await last.click();
    const box = await page.getByRole('navigation', { name: 'Actions for Available workshop', exact: true }).boundingBox();
    expect(box).not.toBeNull(); expect(box!.x).toBeGreaterThanOrEqual(0); expect(box!.x + box!.width).toBeLessThanOrEqual(width); expect(box!.y).toBeGreaterThanOrEqual(0); expect(box!.y + box!.height).toBeLessThanOrEqual(900);
    await page.keyboard.press('Escape'); await fits(page);
    await page.screenshot({ path: `docs/evidence/final/automated-qa/f10-my-events-${width}.png`, fullPage: true });
  });

  test(`My Registrations cards, ticket and dialog focus at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 }); await mock(page, 'PARTICIPANT');
    await page.goto('/my-registrations');
    const card = page.getByRole('listitem').filter({ hasText: registrationId });
    await expect(card).toBeVisible();
    await expect(card.getByText('Status: Active', { exact: true })).toBeVisible(); await expect(page.getByText('Status: Cancelled', { exact: true })).toBeVisible();
    await expect(card).toContainText(registrationId); await expect(card).toContainText('19 Nov 2020'); await expect(card.getByText('🎟', { exact: true })).toBeVisible(); await fits(page);
    const view = card.getByRole('link', { name: 'View registration', exact: true });
    await view.focus(); await page.keyboard.press('Enter');
    const dialog = page.getByRole('dialog', { name: 'Registration details', exact: true });
    await expect(dialog).toBeVisible(); await expect(dialog.getByRole('button', { name: 'Close', exact: true })).toBeFocused();
    await page.keyboard.press('Escape'); await expect(dialog).not.toBeVisible();
    await expect(card.getByRole('link', { name: title, exact: true })).toBeFocused();
    await page.screenshot({ path: `docs/evidence/final/automated-qa/f10-my-registrations-${width}.png`, fullPage: true });
  });
}

for (const role of ['ORGANIZER', 'PARTICIPANT'] as const) test(`${role} empty, error and retry remain distinct`, async ({ page }) => {
  const path = role === 'ORGANIZER' ? '/organizer/events' : '/my-registrations';
  await mock(page, role, 'error'); await page.goto(path);
  await expect(page.getByRole('alert')).toContainText(role === 'ORGANIZER' ? 'Unable to load events.' : 'Unable to load registrations.');
  await page.unroute('**/api/**'); await mock(page, role, 'empty');
  await page.getByRole('button', { name: 'Try again', exact: true }).click();
  await expect(page.getByText(role === 'ORGANIZER' ? 'Create your first event.' : 'You have no registrations yet.', { exact: false })).toBeVisible();
  await expect(page.getByRole('alert')).toHaveCount(0);
});

test('Organizer event registrations table matches the My Events header and mobile cards', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 }); await mock(page, 'ORGANIZER');
  await page.goto(`/organizer/events/${eventId}/registrations`);
  const table = page.getByRole('table', { name: 'Event registrations' });
  await expect(table).toBeVisible();
  await expect(table.locator('thead')).toHaveCSS('background-color', 'rgb(23, 23, 23)');
  await expect(table.getByRole('columnheader', { name: 'Registrant', exact: true })).toHaveCSS('color', 'rgb(255, 255, 255)');
  await expect(table.getByRole('cell', { name: 'UI fixture participant', exact: true })).toBeVisible();
  await page.screenshot({ path: 'docs/evidence/final/automated-qa/f10-organizer-registrations-1440.png', fullPage: true });
  await page.setViewportSize({ width: 390, height: 900 });
  await expect(table).toBeHidden(); await expect(page.getByRole('listitem').getByText('UI fixture participant', { exact: true })).toBeVisible(); await fits(page);
});
