// Design: readable text everywhere, and nothing covers the main button
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

test.beforeEach(async ({ page }) => {
  await page.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  await page.addInitScript(() => localStorage.setItem('cookie-notice-ack', '1'));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
});

test('the form messages and the pop-up form are readable', async ({ page }) => {
  const contrast = async selector => {
    const { violations } = await new AxeBuilder({ page }).include(selector).withRules(['color-contrast']).analyze();
    return violations.flatMap(v => v.nodes.map(n => n.target.join(' ') + ' ' + n.any[0].message));
  };
  const showMessages = form => page.locator(form).evaluate(el => {
    el.querySelectorAll('.field-error').forEach(e => e.classList.add('visible'));
    el.querySelectorAll('.success-msg').forEach(e => { e.style.display = 'block'; e.textContent = 'תודה'; });
    el.querySelectorAll('.submit-error').forEach(e => { e.hidden = false; });
  });
  await page.click('#form-toggle');
  await showMessages('#contact-form');
  expect(await contrast('#contact')).toEqual([]);
  await page.locator('.hero-cta .btn-primary').click();
  await expect(page.locator('.modal-overlay')).toHaveCSS('opacity', '1');
  await showMessages('.modal');
  expect(await contrast('.modal')).toEqual([]);
});

test('the guide and privacy pages are readable and do not scroll sideways', async ({ page }) => {
  for (const name of ['articles/diamond-ring-guide', 'articles/custom-engagement-rings', 'articles/gold-chain-for-women', 'articles/choosing-jewelry-designer', 'privacy']) {
    await page.goto(`/${name}.html`);
    await expect(page.locator('.article-hero')).toHaveCSS('background-color', 'rgb(23, 18, 16)');
    const { violations } = await new AxeBuilder({ page }).withRules(['color-contrast']).analyze();
    expect(violations.flatMap(v => v.nodes.map(n => n.target.join(' ') + ' ' + n.any[0].message)), name).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), name).toBeLessThanOrEqual(0);
  }
});

test('on a first visit the cookie notice does not cover the main button', async ({ browser }, info) => {
  const sizes = info.project.name === 'mobile' ? [[360, 640], [390, 844]] : [[820, 1180], [1024, 768], [1366, 768], [1920, 1080]];
  for (const [width, height] of sizes) {
    const context = await browser.newContext({ viewport: { width, height }, baseURL: 'http://127.0.0.1:4173' });
    const page = await context.newPage();
    await page.goto('/');
    await expect(page.locator('.ck-notice')).toBeVisible();
    await page.locator('.hero-cta .btn-primary').click({ trial: true, timeout: 5000 });
    const [n, b] = [await page.locator('.ck-notice').boundingBox(), await page.locator('.hero-cta .btn-primary').boundingBox()];
    const apart = n.x + n.width <= b.x || b.x + b.width <= n.x || n.y + n.height <= b.y || b.y + b.height <= n.y;
    expect(apart, `${width}x${height}`).toBe(true);
    await context.close();
  }
});

test('the opening shows one photo, with nothing laid over it', async ({ page }) => {
  await expect(page.locator('.hero-photo > *')).toHaveCount(1);
});
