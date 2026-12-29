// Reviews removed from the site + cookie / browser-storage notice
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

const PAGES = ['/', '/articles/diamond-ring-guide.html', '/articles/gold-chain-for-women.html',
  '/articles/custom-engagement-rings.html', '/articles/choosing-jewelry-designer.html'];

test.beforeEach(async ({ page }) => {
  await page.route(/fonts\.(googleapis|gstatic)\.com|cdnjs\.cloudflare\.com/, r => r.abort());
});

test('no reviews or ratings remain on the homepage or in its structured data', async ({ page }) => {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto('/');
  await expect(page.locator('#testimonials, .g-card, a[href="#testimonials"]')).toHaveCount(0);
  const html = await page.content();
  expect(html).not.toMatch(/aggregateRating|"Review"|ביקורות בגוגל|ביקורות 5★/);
  for (const t of await page.locator('script[type="application/ld+json"]').allTextContents()) JSON.parse(t);
  expect(errors.filter(e => !/THREE/.test(e))).toEqual([]);
});

for (const path of PAGES) {
  test(`cookie notice shows once and stays dismissed: ${path}`, async ({ page }) => {
    await page.goto(path);
    const notice = page.locator('.ck-notice');
    await expect(notice).toBeVisible();
    const a11y = await new AxeBuilder({ page }).include('.ck-notice').analyze();
    expect(a11y.violations.map(v => v.id)).toEqual([]);
    await notice.getByRole('button', { name: 'הבנתי' }).click();
    await expect(notice).toBeHidden();
    await page.reload();
    await expect(notice).toBeHidden();
  });
}

test('the footer button reopens the notice', async ({ page }) => {
  await page.goto('/');
  await page.locator('.ck-notice').getByRole('button', { name: 'הבנתי' }).click();
  await page.locator('footer [data-cookie-notice]').click();
  await expect(page.locator('.ck-notice')).toBeVisible();
});
