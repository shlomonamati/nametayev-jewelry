// Change request: portfolio category chips (AC-31 … AC-40)
const { test, expect } = require('@playwright/test');
const ITEMS = '.portfolio-grid .portfolio-item';
const chip = (page, name) => page.getByRole('button', { name, exact: true });

test.beforeEach(async ({ page }) => {
  await page.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  await page.goto('/');
  await page.locator('.portfolio-filter').scrollIntoViewIfNeeded();
});

async function visibleCount(page) {
  return page.locator(ITEMS).evaluateAll(els => els.filter(e => !e.hidden && getComputedStyle(e).display !== 'none').length);
}

test('AC-31/32: group with 5 chips, "הכל" pressed, categories counted 3/1/2/2', async ({ page }) => {
  const g = page.getByRole('group', { name: /סינון/ });
  await expect(g.getByRole('button')).toHaveText(['הכל', 'טבעות', 'שרשראות', 'עגילים', 'צמידים']);
  await expect(chip(page, 'הכל')).toHaveAttribute('aria-pressed', 'true');
  expect(await visibleCount(page)).toBe(8);
  for (const [c, n] of [['ring', 3], ['necklace', 1], ['earrings', 2], ['bracelet', 2]])
    await expect(page.locator(`${ITEMS}[data-category="${c}"]`)).toHaveCount(n);
});

test('AC-33/34/35: filtering shows the right counts, one pressed chip, live announcement', async ({ page }) => {
  for (const [name, n] of [['טבעות', 3], ['שרשראות', 1], ['עגילים', 2], ['צמידים', 2], ['הכל', 8]]) {
    await chip(page, name).click();
    expect(await visibleCount(page)).toBe(n);
    await expect(page.locator('.portfolio-filter [aria-pressed="true"]')).toHaveCount(1);
    await expect(chip(page, name)).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#live-region')).toContainText(`${name}: מוצגים ${n} פריטים`);
  }
  await chip(page, 'טבעות').click();
  const hidden = await page.locator(ITEMS).evaluateAll(els => els.filter(e => e.hidden).map(e => e.offsetParent === null));
  expect(hidden).toHaveLength(5);
  expect(hidden.every(Boolean)).toBe(true);
});

test('AC-36: returning to "הכל" restores full opacity within a second', async ({ page }) => {
  await chip(page, 'טבעות').click();
  await chip(page, 'הכל').click();
  await page.waitForTimeout(1000);
  const ops = await page.locator(ITEMS).evaluateAll(els => els.map(e => getComputedStyle(e).opacity));
  expect(ops.every(o => o === '1')).toBe(true);
  await page.locator(ITEMS).last().scrollIntoViewIfNeeded();
  await expect.poll(() => page.locator(ITEMS + ' img').last().evaluate(i => i.complete && i.naturalWidth > 0)).toBe(true);
});

test('AC-37: keyboard filtering keeps focus and hidden items leave the tab order', async ({ page }) => {
  const c = chip(page, 'עגילים');
  await c.focus();
  await page.keyboard.press('Enter');
  await expect(c).toHaveAttribute('aria-pressed', 'true');
  await expect(c).toBeFocused();
  const s = chip(page, 'שרשראות');
  await s.focus();
  expect(await s.evaluate(el => getComputedStyle(el).outlineStyle)).toBe('solid');
  await page.keyboard.press('Space');
  await expect(s).toHaveAttribute('aria-pressed', 'true');
  await expect(s).toBeFocused();
  const tabbable = await page.locator(ITEMS + '[tabindex="0"]').evaluateAll(els => els.filter(e => e.offsetParent !== null).length);
  expect(tabbable).toBe(1);
});

test('AC-38/39: 375px chips are 44px tall, stable, no overflow, no page jump, no new requests', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.reload();
  await page.locator('.portfolio-filter').scrollIntoViewIfNeeded();
  for (const b of await page.locator('.portfolio-filter button').all()) expect((await b.boundingBox()).height).toBeGreaterThanOrEqual(44);
  const tops = () => page.locator('.portfolio-filter button').evaluateAll(bs => bs.map(b => b.getBoundingClientRect().top));
  const before = await tops();
  // lazy images may legitimately load; no new scripts/styles/fonts/documents/XHR allowed
  const reqs = []; page.on('request', r => { if (r.resourceType() !== 'image') reqs.push(r.resourceType() + ' ' + r.url()); });
  const y = await page.evaluate(() => scrollY);
  await chip(page, 'טבעות').click();
  const after = await tops();
  after.forEach((t, i) => expect(Math.abs(t - before[i])).toBeLessThanOrEqual(2));
  expect(Math.abs((await page.evaluate(() => scrollY)) - y)).toBeLessThanOrEqual(2);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
  expect(reqs).toEqual([]);
});

test('AC-40: reduced motion has negligible transitions on chips and items', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  await page.locator('.portfolio-filter').scrollIntoViewIfNeeded();
  await chip(page, 'צמידים').click();
  expect(await visibleCount(page)).toBe(2);
  const d = await page.locator(ITEMS).first().evaluate(el => parseFloat(getComputedStyle(el).transitionDuration));
  expect(d).toBeLessThanOrEqual(0.00001);
});
