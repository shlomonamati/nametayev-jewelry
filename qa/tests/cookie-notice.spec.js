// Reviews removed from the site + cookie / browser-storage notice
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

const PAGES = ['/', '/articles/diamond-ring-guide.html', '/articles/gold-chain-for-women.html',
  '/articles/custom-engagement-rings.html', '/articles/choosing-jewelry-designer.html', '/privacy.html'];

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

test('privacy policy is linked next to both forms and in every footer, and is accessible', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#contact-form .privacy-note a[href="/privacy.html"]')).toHaveCount(1);
  await expect(page.locator('#modal form .privacy-note a[href="/privacy.html"]')).toHaveCount(1);
  for (const path of PAGES) {
    await page.goto(path);
    await expect(page.locator('footer a[href="/privacy.html"]')).toHaveCount(1);
  }
  await page.goto('/privacy.html');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('מדיניות פרטיות');
  const a11y = await new AxeBuilder({ page }).include('.article-wrap').analyze();
  expect(a11y.violations.map(v => v.id)).toEqual([]);
});

test('the footer nav stays in the footer and does not cover the main nav', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#main-nav .logo')).toBeVisible();
  await page.locator('#main-nav .logo').click({ trial: true });
  await expect(page.locator('footer nav')).toHaveCSS('position', 'static');
});

test('the notice is a small strip at the bottom and covers no round button', async ({ page }) => {
  for (const path of ['/', '/articles/diamond-ring-guide.html']) {
    await page.goto(path);
    const box = async sel => page.locator(sel).boundingBox();
    const n = await box('.ck-notice');
    const { height } = page.viewportSize();
    expect(n.height, path).toBeLessThan(70);
    expect(n.y, path).toBeGreaterThan(height * 0.8);
    for (const sel of ['.whatsapp-btn', '.aw-trigger']) {
      const b = await box(sel);
      expect(b.x + b.width <= n.x || b.y + b.height <= n.y, `${path} ${sel}`).toBe(true);
    }
    await page.locator('.ck-notice summary').click();
    await expect(page.locator('.ck-notice')).toContainText('Google Fonts');
    if (page.viewportSize().width <= 800) await expect(page.locator('.whatsapp-btn')).toBeHidden();
    await page.locator('.ck-notice').getByRole('button', { name: 'הבנתי' }).click();
    await expect(page.locator('.whatsapp-btn')).toBeVisible();
    await page.evaluate(() => localStorage.clear());
  }
});
