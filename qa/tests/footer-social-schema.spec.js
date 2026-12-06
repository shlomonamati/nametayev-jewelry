// Change request: footer social links, sameAs, hours and address (AC-11 … AC-18)
const { test, expect } = require('@playwright/test');
const IG = 'https://www.instagram.com/shlomi_namatiev/';
const FB = 'https://www.facebook.com/share/1CcvyTfxbv/';

test.beforeEach(async ({ page }) => {
  await page.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  await page.goto('/');
});

test('AC-11/12: two social links with safe attributes and hidden SVG icons', async ({ page }) => {
  const links = page.locator('.footer-inner a[href*="instagram.com"], .footer-inner a[href*="facebook.com"]');
  await expect(links).toHaveCount(2);
  await expect(page.locator(`.footer-inner a[href="${IG}"]`)).toHaveCount(1);
  await expect(page.locator(`.footer-inner a[href="${FB}"]`)).toHaveCount(1);
  for (const a of await links.all()) {
    await expect(a).toHaveAttribute('target', '_blank');
    expect(await a.getAttribute('rel')).toMatch(/noopener/);
    expect(await a.getAttribute('rel')).toMatch(/noreferrer/);
    expect(await a.getAttribute('aria-label')).toMatch(/[א-ת]/);
    await expect(a.locator('svg[aria-hidden="true"]')).toHaveCount(1);
  }
});

test('AC-13: links are visible, at least 24x24, after the footer nav, no horizontal scroll', async ({ page }) => {
  const a = page.locator(`.footer-inner a[href="${IG}"]`);
  await a.scrollIntoViewIfNeeded();
  await expect(a).toBeVisible();
  const box = await a.boundingBox();
  expect(box.width).toBeGreaterThanOrEqual(24);
  expect(box.height).toBeGreaterThanOrEqual(24);
  const order = await page.evaluate(() => {
    const nav = document.querySelector('.footer-links'), s = document.querySelector('.footer-social');
    return !!(nav.compareDocumentPosition(s) & Node.DOCUMENT_POSITION_FOLLOWING);
  });
  expect(order).toBe(true);
  await a.focus();
  expect(await a.evaluate(el => getComputedStyle(el).outlineStyle)).toBe('solid');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
});

test('AC-14/15: sameAs equals the footer hrefs and all JSON-LD parses unchanged', async ({ page }) => {
  const data = await page.evaluate(() => [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => JSON.parse(s.textContent)));
  const store = data.find(d => d['@type'] === 'JewelryStore');
  expect(store.sameAs).toHaveLength(2);
  const hrefs = await page.locator('.footer-social a').evaluateAll(as => as.map(a => a.href));
  expect([...store.sameAs].sort()).toEqual([...hrefs].sort());
  expect(store.telephone).toBe('+972542985027');
  expect(store.address.addressLocality).toBe('רמת גן');
  expect(store.openingHoursSpecification).toHaveLength(2);
  expect(store.aggregateRating.reviewCount).toBe('70');
});

test('AC-16/17: address and hours are visible in #contact and the footer', async ({ page }) => {
  for (const sel of ['#contact address', 'footer address']) {
    const t = await page.locator(sel).first().innerText();
    for (const x of ['הבורסה', 'רמת גן', 'א׳–ה׳ 08:00–19:00', 'ו׳ 08:00–14:30']) expect(t).toContain(x);
  }
});

test('AC-18: hours block is a labelled group with readable size', async ({ page }) => {
  const g = page.locator('#contact address [role="group"]');
  await expect(g).toHaveAttribute('aria-label', 'שעות פתיחה');
  const fs = await g.evaluate(el => parseFloat(getComputedStyle(el).fontSize));
  expect(fs).toBeGreaterThanOrEqual(12.8);
});
