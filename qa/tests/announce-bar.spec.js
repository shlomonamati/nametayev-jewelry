// Change request: announce bar (AC-1 … AC-10)
const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
});

test('AC-1/2/3/4: bar is above the nav, dark, gold text, with accessible close button', async ({ page }) => {
  await page.goto('/');
  const bar = page.locator('#announce-bar');
  await expect(bar).toBeVisible();
  await expect(bar).toContainText('ייעוץ אישי חינם');
  await expect(bar).toContainText('תכשיט בהתאמה תוך 3–7 ימים');
  const m = await page.evaluate(() => {
    const b = document.getElementById('announce-bar'), n = document.getElementById('main-nav');
    const r = b.getBoundingClientRect(), nr = n.getBoundingClientRect();
    const bg = getComputedStyle(b).backgroundColor.match(/\d+/g).map(Number);
    return { bottom: r.bottom, navTop: nr.top, h: r.height, bg, color: getComputedStyle(b).color,
      before: !!(b.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_FOLLOWING),
      sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth };
  });
  expect(m.before).toBe(true);
  expect(m.navTop).toBeGreaterThanOrEqual(m.bottom - 1);
  expect(Math.max(...m.bg)).toBeLessThanOrEqual(0x16);
  expect(m.h).toBeLessThanOrEqual(56);
  expect(m.sw).toBeLessThanOrEqual(m.cw);
  const close = page.getByRole('button', { name: 'סגור הודעה' });
  await expect(close).toHaveText('×');
  const box = await close.boundingBox();
  expect(box.width).toBeGreaterThanOrEqual(24);
  expect(box.height).toBeGreaterThanOrEqual(24);
});

test('AC-5: nav stays fixed at top 0 after scrolling', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => window.scrollTo(0, 400));
  await expect.poll(() => page.evaluate(() => {
    const n = document.getElementById('main-nav');
    return getComputedStyle(n).position + ':' + Math.round(n.getBoundingClientRect().top);
  })).toBe('fixed:0');
});

test('AC-7/8: closing hides the bar, nav moves to top, state persists across reload', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'סגור הודעה' }).click();
  await expect(page.locator('#announce-bar')).toBeHidden();
  expect(await page.evaluate(() => localStorage.getItem('announceBarClosed'))).toBe('1');
  expect(await page.evaluate(() => Math.round(document.getElementById('main-nav').getBoundingClientRect().top))).toBe(0);
  await page.reload();
  await expect(page.locator('#announce-bar')).toBeHidden();
});

test('AC-8: without the stored key the bar shows again', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.removeItem('announceBarClosed'));
  await page.reload();
  await expect(page.locator('#announce-bar')).toBeVisible();
});

test('AC-9: keyboard close works with a focus ring; localStorage errors do not throw', async ({ page }) => {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(() => {
    Storage.prototype.setItem = () => { throw new Error('blocked'); };
    Storage.prototype.getItem = () => { throw new Error('blocked'); };
  });
  await page.goto('/');
  const close = page.locator('#announce-close');
  await close.focus();
  const outline = await close.evaluate(el => getComputedStyle(el).outlineStyle);
  expect(outline).toBe('solid');
  await page.keyboard.press('Enter');
  await expect(page.locator('#announce-bar')).toBeHidden();
  expect(await page.evaluate(() => document.activeElement && document.activeElement.className)).toContain('logo');
  expect(errors).toEqual([]);
});

test('AC-10: bar link scrolls to #contact and does not close the bar', async ({ page }) => {
  await page.goto('/');
  await page.locator('#announce-bar a[href="#contact"]').click();
  await expect(page).toHaveURL(/#contact$/);
  await expect(page.locator('#announce-bar')).toBeAttached();
  expect(await page.evaluate(() => document.getElementById('announce-bar').hidden)).toBe(false);
});

test('AC-6: mobile menu opens below the nav without overlapping the bar', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/');
  await page.locator('#hamburger').click();
  await expect(page.locator('#hamburger')).toHaveAttribute('aria-expanded', 'true');
  const r = await page.evaluate(() => ({
    bar: document.getElementById('announce-bar').getBoundingClientRect().bottom,
    nav: document.getElementById('nav-links').getBoundingClientRect().top,
    navBottom: document.getElementById('main-nav').getBoundingClientRect().bottom }));
  expect(r.nav).toBeGreaterThanOrEqual(r.bar);
  expect(Math.abs(r.nav - r.navBottom)).toBeLessThanOrEqual(2);
});
