// Change request: visible FAQ (AC-19 … AC-26)
const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
});

async function faqSchema(page) {
  return page.evaluate(() => [...document.querySelectorAll('script[type="application/ld+json"]')]
    .map(s => JSON.parse(s.textContent)).filter(d => d['@type'] === 'FAQPage'));
}

test('AC-19/20/21: section is before #contact, closed, and matches FAQPage exactly', async ({ page }) => {
  await page.goto('/');
  const faq = page.locator('section#faq');
  const labelled = await faq.getAttribute('aria-labelledby');
  expect(await page.locator('#' + labelled).evaluate(e => e.tagName)).toBe('H2');
  const before = await page.evaluate(() => !!(document.getElementById('faq').compareDocumentPosition(document.getElementById('contact')) & Node.DOCUMENT_POSITION_FOLLOWING));
  expect(before).toBe(true);
  const details = faq.locator('details');
  await expect(details).toHaveCount(4);
  for (const d of await details.all()) expect(await d.evaluate(e => e.open)).toBe(false);
  const schemas = await faqSchema(page);
  expect(schemas).toHaveLength(1);
  const q = schemas[0].mainEntity;
  expect(q).toHaveLength(4);
  for (let i = 0; i < 4; i++) {
    expect((await details.nth(i).locator('summary').textContent()).trim()).toBe(q[i].name);
    expect((await details.nth(i).locator('p').textContent()).trim()).toBe(q[i].acceptedAnswer.text);
  }
  expect(JSON.stringify(schemas)).not.toContain('בהבורסה');
});

test('AC-22/23/24: summary toggles by mouse and keyboard, 44px tall, name = question', async ({ page }) => {
  await page.goto('/');
  const d = page.locator('#faq details');
  const s0 = d.nth(0).locator('summary');
  await s0.scrollIntoViewIfNeeded();
  await s0.click();
  await expect(d.nth(0)).toHaveAttribute('open', '');
  await expect(d.nth(1)).not.toHaveAttribute('open', '');
  await s0.click();
  await expect(d.nth(0)).not.toHaveAttribute('open', '');
  await s0.focus();
  await page.keyboard.press('Enter');
  await expect(d.nth(0)).toHaveAttribute('open', '');
  await page.keyboard.press('Space');
  await expect(d.nth(0)).not.toHaveAttribute('open', '');
  expect(await s0.evaluate(el => getComputedStyle(el).outlineStyle)).toBe('solid');
  expect((await s0.boundingBox()).height).toBeGreaterThanOrEqual(44);
  expect(await s0.getAttribute('aria-expanded')).toBeNull();
  expect((await s0.textContent()).trim()).toBe('כמה עולה טבעת אירוסין בעיצוב אישי?');
  // the +/- sign is CSS-only, so it is not part of the text content
  expect(await s0.evaluate(el => getComputedStyle(el, '::after').content)).toMatch(/\+|−/);
});

test('AC-25: reduced motion keeps transitions negligible and toggling works', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const s = page.locator('#faq summary').first();
  const dur = await s.evaluate(el => parseFloat(getComputedStyle(el).transitionDuration));
  expect(dur).toBeLessThanOrEqual(0.00001);
  await s.click();
  await expect(page.locator('#faq details').first()).toHaveAttribute('open', '');
});

test('AC-26: open FAQ at 375px has no horizontal scroll and is RTL on dark', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/');
  for (const s of await page.locator('#faq summary').all()) { await s.scrollIntoViewIfNeeded(); await s.click(); }
  const r = await page.evaluate(() => {
    const d = document.querySelector('#faq details');
    return { sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth,
      dir: getComputedStyle(d).direction, bg: getComputedStyle(d).backgroundColor };
  });
  expect(r.sw).toBeLessThanOrEqual(r.cw);
  expect(r.dir).toBe('rtl');
  expect(Math.max(...r.bg.match(/\d+/g).map(Number))).toBeLessThan(0x30);
});
