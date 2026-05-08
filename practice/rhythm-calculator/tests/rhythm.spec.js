const { test, expect } = require('@playwright/test');
const path = require('path');

const PAGE_URL = `file://${path.resolve(__dirname, '../index.html')}`;

test.beforeEach(async ({ page }) => {
  await page.goto(PAGE_URL);
});

// ─── Default state ────────────────────────────────────────────────────────────

test('loads with 4/4 selected by default', async ({ page }) => {
  await expect(page.locator('.timesig-btn.active')).toHaveText('4/4');
  await expect(page.locator('#timeSigStatus')).toHaveText('4/4');
});

test('loads with quarter-note mode selected by default', async ({ page }) => {
  await expect(page.locator('.mode-btn.active')).toHaveText('1/4');
});

test('loads with tempo 80 by default', async ({ page }) => {
  await expect(page.locator('#tempoValue')).toHaveText('80');
});

test('loads with no active accents', async ({ page }) => {
  await expect(page.locator('#activeCount')).toHaveText('0');
});

// ─── Time signature switching ─────────────────────────────────────────────────

test('switching to 3/4 updates the status and active button', async ({ page }) => {
  await page.click('.timesig-btn:has-text("3/4")');
  await expect(page.locator('#timeSigStatus')).toHaveText('3/4');
  await expect(page.locator('.timesig-btn.active')).toHaveText('3/4');
});

test('switching to 3/4 shows 3 beat labels', async ({ page }) => {
  await page.click('.timesig-btn:has-text("3/4")');
  await expect(page.locator('.beat-label')).toHaveCount(3);
});

test('switching to 6/8 shows 2 beat labels', async ({ page }) => {
  await page.click('.timesig-btn:has-text("6/8")');
  await expect(page.locator('.beat-label')).toHaveCount(2);
});

test('switching time signature resets the active accent count', async ({ page }) => {
  await page.locator('.grid-cell').first().click();
  await expect(page.locator('#activeCount')).toHaveText('1');
  await page.click('.timesig-btn:has-text("3/4")');
  await expect(page.locator('#activeCount')).toHaveText('0');
});

// ─── Mode switching ───────────────────────────────────────────────────────────

test('switching to 1/16 mode updates the active mode button', async ({ page }) => {
  await page.click('.mode-btn:has-text("1/16")');
  await expect(page.locator('.mode-btn.active')).toHaveText('1/16');
});

test('4/4 in 1/16 mode shows 16 grid cells', async ({ page }) => {
  await page.click('.mode-btn:has-text("1/16")');
  await expect(page.locator('.grid-cell')).toHaveCount(16);
});

test('4/4 always shows 16 grid cells regardless of mode', async ({ page }) => {
  await expect(page.locator('.grid-cell')).toHaveCount(16);
  await page.click('.mode-btn:has-text("1/8")');
  await expect(page.locator('.grid-cell')).toHaveCount(16);
});

test('3/4 in quarter mode shows 3 grid cells, in 1/8 mode shows 12', async ({ page }) => {
  await page.click('.timesig-btn:has-text("3/4")');
  await expect(page.locator('.grid-cell')).toHaveCount(3);
  await page.click('.mode-btn:has-text("1/8")');
  await expect(page.locator('.grid-cell')).toHaveCount(12);
});

// ─── Grid cell interaction ────────────────────────────────────────────────────

test('clicking a grid cell increments the active accent count', async ({ page }) => {
  await page.locator('.grid-cell').first().click();
  await expect(page.locator('#activeCount')).toHaveText('1');
});

test('clicking the same grid cell twice returns the count to zero', async ({ page }) => {
  await page.locator('.grid-cell').first().click();
  await page.locator('.grid-cell').first().click();
  await expect(page.locator('#activeCount')).toHaveText('0');
});

test('clicking multiple cells accumulates the count', async ({ page }) => {
  await page.click('.mode-btn:has-text("1/16")');
  await page.locator('.grid-cell').nth(0).click();
  await page.locator('.grid-cell').nth(4).click();
  await page.locator('.grid-cell').nth(8).click();
  await expect(page.locator('#activeCount')).toHaveText('3');
});

// ─── Clear bar ────────────────────────────────────────────────────────────────

test('Clear Bar resets all active cells and the count', async ({ page }) => {
  await page.click('.mode-btn:has-text("1/16")');
  await page.locator('.grid-cell').nth(0).click();
  await page.locator('.grid-cell').nth(4).click();
  await expect(page.locator('#activeCount')).toHaveText('2');
  await page.click('button:has-text("Clear Bar")');
  await expect(page.locator('#activeCount')).toHaveText('0');
  await expect(page.locator('.grid-cell.active')).toHaveCount(0);
});

// ─── URL hash persistence (requires bb/bookmark-attempt merged to main) ───────
// TODO: uncomment these once the bookmark feature lands on main.
//
// test('URL hash updates after toggling a grid cell', async ({ page }) => {
//   await page.locator('.grid-cell').first().click();
//   expect(page.url()).toContain('ts=44');
//   expect(page.url()).toContain('p0=1');
// });
//
// test('restores state from a URL hash on load', async ({ page }) => {
//   await page.goto(`${PAGE_URL}#ts=34&m=eighth&bpm=120&wv=100&cv=100&sw=0&bars=1&p0=1&p1=0`);
//   await expect(page.locator('#timeSigStatus')).toHaveText('3/4');
//   await expect(page.locator('.mode-btn.active')).toHaveText('1/8');
//   await expect(page.locator('#tempoValue')).toHaveText('120');
//   await expect(page.locator('#activeCount')).toHaveText('1');
// });
