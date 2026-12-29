// Interactive gallery (React + Base UI), page order and the accessibility icon
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

test.beforeEach(async ({ page }) => {
  await page.route(/fonts\.(googleapis|gstatic)\.com|cdnjs\.cloudflare\.com/, r => r.abort());
  await page.addInitScript(() => localStorage.setItem('cookie-notice-ack', '1'));
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

const cards = page => page.locator('#gallery button.portfolio-item');

test('filters show the matching pieces', async ({ page }) => {
  await page.goto('/');
  await expect(cards(page)).toHaveCount(8);
  for (const [label, count] of [['טבעות', 3], ['עגילים', 2], ['שרשראות', 1], ['צמידים', 2], ['הכול', 8]]) {
    await page.locator('.gallery-filter', { hasText: label }).click();
    await expect(cards(page)).toHaveCount(count);
  }
});

test('a piece opens, moves, closes with Escape and returns focus', async ({ page }) => {
  await page.goto('/');
  await cards(page).first().click();
  const dialog = page.getByRole('dialog', { name: 'טבעת האלו יהלומים' });
  await expect(dialog).toBeVisible();
  const href = decodeURIComponent(await dialog.locator('.piece-whatsapp').getAttribute('href'));
  expect(href).toContain('wa.me/972542985027');
  expect(href).toContain('טבעת האלו יהלומים');
  await page.keyboard.press('ArrowLeft');
  await expect(page.locator('.piece-name')).toHaveText('טבעת סוליטר אובל');
  await page.getByRole('button', { name: 'התכשיט הקודם' }).click();
  await expect(page.locator('.piece-name')).toHaveText('טבעת האלו יהלומים');
  await page.keyboard.press('Escape');
  await expect(page.locator('.piece')).toHaveCount(0);
  await expect(cards(page).first()).toBeFocused();
});

test('"leave details" fills the contact form and moves there', async ({ page }) => {
  await page.goto('/');
  await page.locator('.gallery-filter', { hasText: 'עגילים' }).click();
  await cards(page).first().click();
  await page.locator('.piece-form').click();
  await expect(page.locator('.piece')).toHaveCount(0);
  await expect(page.locator('#cf-type')).toHaveValue('earrings');
  await expect(page.locator('#cf-msg')).toHaveValue(/עגילי טיפה תלויים/);
  await expect(page.locator('#cf-first')).toBeFocused();
  await expect(page.locator('#cf-first')).toBeInViewport();
});

test('the dialog actions fit the screen and nothing covers them', async ({ page }) => {
  await page.goto('/');
  await cards(page).first().click();
  for (const s of ['.piece-whatsapp', '.piece-form', '.piece-close']) {
    await expect(page.locator(s)).toBeInViewport({ ratio: 1 });
    await page.locator(s).click({ trial: true });
  }
});

test('no contrast or gallery accessibility violations', async ({ page }) => {
  await page.goto('/');
  await expect(cards(page)).toHaveCount(8);
  await page.addStyleTag({ content: '.reveal{opacity:1!important;transform:none!important}' });
  const pageContrast = await new AxeBuilder({ page }).withRules(['color-contrast']).analyze();
  expect(pageContrast.violations.flatMap(v => v.nodes.map(n => n.target.join(' ') + ' ' + n.any[0].message))).toEqual([]);
  await cards(page).first().click();
  const dialog = await new AxeBuilder({ page }).include('.piece').analyze();
  expect(dialog.violations.map(v => v.id)).toEqual([]);
});

test('without JavaScript the pieces are still in the page', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL: 'http://127.0.0.1:4173' });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.locator('#gallery article.portfolio-item')).toHaveCount(8);
  await context.close();
});

test('jewelry comes right after the hero, and the accessibility icon has two legs', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('main > section').nth(1)).toHaveAttribute('id', 'portfolio');
  for (const path of ['/', '/articles/diamond-ring-guide.html']) {
    await page.goto(path);
    // The body line must stop at the waist (y=14); reaching the feet (y=20) looks like a third leg
    await expect(page.locator('#aw-trigger svg path')).toHaveAttribute('d', 'M5 9h14M12 9v5M8 20l4-6 4 6');
  }
});

test('the WhatsApp button does not cover the hero buttons', async ({ page }, info) => {
  const widths = info.project.name === 'mobile' ? [360, 390] : [1024, 1280, 1366, 1440, 1600, 1920];
  for (const width of widths) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    const wa = await page.locator('.whatsapp-btn').boundingBox();
    for (const el of await page.locator('.hero-cta > *').all()) {
      const b = await el.boundingBox();
      // Same columns = it covers the button at some scroll position
      expect(wa.x + wa.width <= b.x || b.x + b.width <= wa.x, `width ${width}`).toBe(true);
    }
  }
});
