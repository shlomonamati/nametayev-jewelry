// Change request: remove Three.js, keep fast Hero (AC-27 … AC-30)
const { test, expect } = require('@playwright/test');

test('AC-27/29/30: no Three.js request/script/global, hero image eager and high priority, no errors', async ({ page }) => {
  const reqs = [], errors = [];
  page.on('request', r => reqs.push(r.url()));
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  await page.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  await page.goto('/', { waitUntil: 'load' });
  expect(reqs.filter(u => /three|cdnjs\.cloudflare\.com/.test(u))).toEqual([]);
  await expect(page.locator('script[src*="three"]')).toHaveCount(0);
  expect(await page.evaluate(() => typeof window.THREE)).toBe('undefined');
  const hero = page.locator('.hero-photo-side img');
  await expect(hero).toHaveAttribute('loading', 'eager');
  await expect(hero).toHaveAttribute('fetchpriority', 'high');
  await expect(hero).toHaveAttribute('width', /\d+/);
  await expect(hero).toHaveAttribute('height', /\d+/);
  await expect(hero).toBeVisible();
  expect(await hero.evaluate(i => i.naturalWidth)).toBeGreaterThan(0);
  expect(await page.content()).not.toMatch(/THREE|hero-canvas/);
  expect(errors).toEqual([]);
});

test('AC-28: mobile + reduced motion has no canvas', async ({ page }) => {
  await page.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/');
  await expect(page.locator('canvas')).toHaveCount(0);
});
