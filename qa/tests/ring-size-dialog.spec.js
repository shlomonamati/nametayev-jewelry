// Change request: ring size guide dialog (AC-41 … AC-50)
const { test, expect } = require('@playwright/test');
const NAME = 'איך מודדים מידת טבעת?';

test.beforeEach(async ({ page }) => {
  await page.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  await page.goto('/');
});
const opener = page => page.locator('#contact').getByRole('button', { name: NAME });
async function open(page) { await opener(page).scrollIntoViewIfNeeded(); await opener(page).click(); }
const inside = page => page.evaluate(() => document.getElementById('ring-size-dialog').contains(document.activeElement));

test('AC-41/42: opener has aria-haspopup, dialog starts closed, opens with focus inside', async ({ page }) => {
  await expect(opener(page)).toHaveAttribute('aria-haspopup', 'dialog');
  expect(await page.locator('dialog#ring-size-dialog').evaluate(d => d.open)).toBe(false);
  await open(page);
  await expect(page.getByRole('dialog', { name: NAME })).toBeVisible();
  expect(await inside(page)).toBe(true);
});

test('AC-43: content has steps, circumference in mm, tip and a contact link', async ({ page }) => {
  await open(page);
  const d = page.locator('#ring-size-dialog');
  expect(await d.locator('ol li').count()).toBeGreaterThanOrEqual(3);
  const t = await d.innerText();
  expect(t).toContain('היקף');
  expect(t).toContain('מ״מ');
  expect(t).toContain('טיפ');
  await expect(d.locator('a[href="#contact"]')).toHaveCount(1);
  for (const img of await d.locator('img').all()) expect(await img.getAttribute('alt')).toBeTruthy();
});

test('AC-44/45: Escape, close button and backdrop close and restore focus', async ({ page }) => {
  await open(page);
  await page.keyboard.press('Escape');
  await expect(page.locator('#ring-size-dialog')).not.toBeVisible();
  await expect(opener(page)).toBeFocused();
  await open(page);
  await page.getByRole('button', { name: 'סגור את מדריך המידות' }).click();
  await expect(page.locator('#ring-size-dialog')).not.toBeVisible();
  await expect(opener(page)).toBeFocused();
  await open(page);
  await page.mouse.click(5, 5);
  await expect(page.locator('#ring-size-dialog')).not.toBeVisible();
  await expect(opener(page)).toBeFocused();
});

test('AC-46: focus is trapped inside the dialog in both directions', async ({ page }) => {
  await open(page);
  for (let i = 0; i < 6; i++) { await page.keyboard.press('Tab'); expect(await inside(page)).toBe(true); }
  for (let i = 0; i < 6; i++) { await page.keyboard.press('Shift+Tab'); expect(await inside(page)).toBe(true); }
});

test('AC-47: contact link closes the dialog and lands on #contact', async ({ page }) => {
  await open(page);
  await page.locator('#ring-size-dialog a[href="#contact"]').click();
  await expect(page.locator('#ring-size-dialog')).not.toBeVisible();
  await expect(page).toHaveURL(/#contact$/);
  const inView = await page.evaluate(() => { const r = document.getElementById('contact').getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; });
  expect(inView).toBe(true);
});

test('AC-48: 375px dialog fits the viewport with a visible close button and no overflow', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 600 });
  await open(page);
  const r = await page.evaluate(() => {
    const el = document.getElementById('ring-size-dialog');
    const d = el.getBoundingClientRect(), c = document.getElementById('ring-size-close').getBoundingClientRect();
    return { l: d.left, r: d.right, t: d.top, b: d.bottom, ct: c.top, cb: c.bottom,
      sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, ov: getComputedStyle(el).overflowY };
  });
  expect(r.l).toBeGreaterThanOrEqual(0);
  expect(r.r).toBeLessThanOrEqual(375);
  expect(r.b).toBeLessThanOrEqual(600);
  expect(r.ct).toBeGreaterThanOrEqual(r.t);
  expect(r.cb).toBeLessThanOrEqual(r.b);
  expect(r.sw).toBeLessThanOrEqual(r.cw);
  expect(['auto', 'scroll']).toContain(r.ov);
});

test('AC-49: dark background, gold border; reduced motion transitions negligible', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  await open(page);
  const s = await page.locator('#ring-size-dialog').evaluate(el => { const c = getComputedStyle(el); return { bg: c.backgroundColor, b: c.borderTopColor, d: parseFloat(c.transitionDuration) }; });
  expect(s.bg).toBe('rgb(22, 22, 22)');
  expect(s.b).toBe('rgb(201, 168, 76)');
  expect(s.d).toBeLessThanOrEqual(0.00001);
});

test('AC-50: existing #modal still opens and closes', async ({ page }) => {
  await page.evaluate(() => openModal());
  await expect(page.locator('#modal')).toHaveClass(/active/);
  await page.evaluate(() => closeModal());
  await expect(page.locator('#modal')).not.toHaveClass(/active/);
  await open(page);
  await expect(page.getByRole('dialog', { name: NAME })).toBeVisible();
});
