// Light color scheme: black only in the hero, the menu and the footer
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

test.beforeEach(async ({ page }) => {
  await page.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  await page.addInitScript(() => localStorage.setItem('cookie-notice-ack', '1'));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
});

test('every section after the hero is light', async ({ page }) => {
  const dark = await page.locator('main > section:not(#home)').evaluateAll(sections => sections
    .filter(el => Math.min(...getComputedStyle(el).backgroundColor.match(/\d+/g).slice(0, 3).map(Number)) < 200)
    .map(el => el.id));
  expect(dark).toEqual([]);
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
  await page.addStyleTag({ content: '.reveal{opacity:1!important;transform:none!important}' });
  await showMessages('#contact-form');
  expect(await contrast('#contact')).toEqual([]);
  await page.locator('.hero-cta .btn-primary').click();
  await expect(page.locator('.modal-overlay')).toHaveCSS('opacity', '1');
  await showMessages('.modal');
  expect(await contrast('.modal')).toEqual([]);
});
