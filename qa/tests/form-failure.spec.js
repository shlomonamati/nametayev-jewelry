// A lead that was not saved must never look like a success
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

const FAILURES = {
  'server error': r => r.fulfill({ status: 500, body: '' }),
  'server unreachable': r => r.abort('namenotresolved'),
};

test.beforeEach(async ({ page }) => {
  await page.route(/fonts\.(googleapis|gstatic)\.com|cdnjs\.cloudflare\.com/, r => r.abort());
});

for (const [name, fail] of Object.entries(FAILURES)) {
  test(`contact form, ${name}: shows an error, keeps the details, and a retry succeeds`, async ({ page }) => {
    let broken = true;
    await page.route('**/rest/v1/contact_submissions', r => broken ? fail(r) : r.fulfill({ status: 201, body: '' }));
    await page.goto('/');
    await page.click('#form-toggle');
    await page.fill('#cf-first', 'בדיקה');
    await page.fill('#cf-phone', '0540000000');
    const submit = page.locator('#contact-form [type="submit"]');
    await submit.click();
    const error = page.locator('#contact-error');
    await expect(error).toBeVisible();
    await expect(error).toBeFocused();
    await expect(error.locator('a[href^="https://wa.me/972542985027"]')).toBeVisible();
    await expect(page.locator('#contact-success')).toBeHidden();
    await expect(page.locator('#cf-first')).toHaveValue('בדיקה');
    await expect(page.locator('#cf-phone')).toHaveValue('0540000000');
    // The form fades in on scroll; contrast is only meaningful once it is fully visible
    await expect(page.locator('#contact-form')).toHaveCSS('opacity', '1');
    const a11y = await new AxeBuilder({ page }).include('#contact-error').analyze();
    expect(a11y.violations.map(v => v.id)).toEqual([]);
    broken = false;
    await submit.click();
    await expect(page.locator('#contact-success')).toBeVisible();
    await expect(error).toBeHidden();
  });
}

test('modal form: a failure shows an error and keeps the modal open', async ({ page }) => {
  await page.route('**/rest/v1/contact_submissions', FAILURES['server error']);
  await page.goto('/');
  await page.evaluate(() => openModal());
  await page.fill('#m-name', 'בדיקה');
  await page.fill('#m-phone', '0540000000');
  await page.locator('#modal form [type="submit"]').click();
  await expect(page.locator('#modal-error')).toBeVisible();
  await expect(page.locator('#modal-success')).toBeHidden();
  await expect(page.locator('#modal')).toHaveClass(/active/);
  await expect(page.locator('#m-name')).toHaveValue('בדיקה');
});

test('the footer nav stays in the footer and does not cover the main nav', async ({ page }) => {
  await page.goto('/');
  await page.locator('#main-nav .logo').click({ trial: true });
  await expect(page.locator('footer nav')).toHaveCSS('position', 'static');
});
