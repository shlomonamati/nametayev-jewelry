// What a visitor expects while browsing: Back, menu, services, forms, even gallery
const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  await page.route(/supabase\.co/, r => r.fulfill({ status: 201, body: '' }));
  await page.addInitScript(() => localStorage.setItem('cookie-notice-ack', '1'));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/privacy.html');
  await page.goto('/');
});

const back = page => page.evaluate(() => { history.back(); });
const card = page => page.locator('#gallery button.portfolio-item').first();

test('Back closes an open piece or form and stays on the site', async ({ page }) => {
  await card(page).click();
  await expect(page.locator('.piece')).toBeVisible();
  await back(page);
  await expect(page.locator('.piece')).toHaveCount(0);
  await expect(page).toHaveURL(/4173\/$/);
  await page.locator('.hero-cta .btn-primary').click();
  await expect(page.locator('#modal')).toHaveClass(/active/);
  await back(page);
  await expect(page.locator('#modal')).not.toHaveClass(/active/);
  await expect(page).toHaveURL(/4173\/$/);
  await back(page);
  await expect(page).toHaveURL(/privacy\.html/);
});

test('after closing a piece with its button, one Back leaves the page', async ({ page }) => {
  await card(page).click();
  await page.locator('.piece-close').click();
  await expect(page.locator('.piece')).toHaveCount(0);
  await back(page);
  await expect(page).toHaveURL(/privacy\.html/);
});

test('the phone menu locks the page, closes with Escape and Back, and its links work', async ({ page }, info) => {
  test.skip(info.project.name !== 'mobile', 'phone menu');
  const menu = page.locator('#nav-links');
  await page.locator('#hamburger').click();
  await expect(menu).toHaveClass(/open/);
  await expect(page.locator('html')).toHaveCSS('overflow', 'hidden');
  await page.keyboard.press('Escape');
  await expect(menu).not.toHaveClass(/open/);
  await page.locator('#hamburger').click();
  await back(page);
  await expect(menu).not.toHaveClass(/open/);
  await expect(page).toHaveURL(/4173\/$/);
  await page.locator('#hamburger').click();
  await menu.getByRole('link', { name: 'תהליך' }).click();
  await expect(menu).not.toHaveClass(/open/);
  await expect(page).toHaveURL(/#process$/);
  await expect(page.locator('#process-heading')).toBeInViewport();
  await back(page);
  await expect(page).toHaveURL(/4173\/$/);
});

test('swiping moves between pieces', async ({ page }, info) => {
  test.skip(info.project.name !== 'mobile', 'touch');
  await card(page).click();
  const name = page.locator('.piece-name');
  const first = await name.textContent();
  await expect(page.locator('.piece-count')).toHaveText('1 מתוך 8');
  const box = await page.locator('.piece-photo').boundingBox();
  const cdp = await page.context().newCDPSession(page);
  const y = box.y + box.height / 2;
  const swipe = async (from, to) => {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: from, y }] });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: to, y }] });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  };
  await swipe(100, 260);
  await expect(page.locator('.piece-count')).toHaveText('2 מתוך 8');
  await expect(name).not.toHaveText(first);
  await swipe(260, 100);
  await expect(name).toHaveText(first);
});

test('a service opens the form about it, without erasing what was typed', async ({ page }) => {
  await page.locator('.service a', { hasText: 'חריטה אישית' }).click();
  await expect(page.locator('#cf-msg')).toHaveValue('אשמח לפרטים: חריטה אישית.');
  await expect(page.locator('#cf-first')).toBeInViewport();
  await page.locator('.service a', { hasText: 'טבעות אירוסין' }).click();
  await expect(page.locator('#cf-msg')).toHaveValue('אשמח לפרטים: טבעות אירוסין.');
  await expect(page.locator('#cf-type')).toHaveValue('engagement');
  await page.locator('#cf-msg').fill('הטקסט שלי');
  await page.locator('.service a', { hasText: 'מתנות' }).click();
  await expect(page.locator('#cf-msg')).toHaveValue('הטקסט שלי');
});

test('a short phone number is caught, and the confirmation stays on screen', async ({ page }) => {
  let sent = 0;
  await page.route(/supabase\.co/, r => { sent++; return r.fulfill({ status: 201, body: '' }); });
  await page.locator('.hero-cta .btn-primary').click();
  await page.locator('#m-name').fill('דנה');
  await page.locator('#m-phone').fill('0541');
  await page.locator('#modal [type="submit"]').click();
  await expect(page.locator('#m-phone-err')).toBeVisible();
  expect(sent).toBe(0);
  await page.locator('#m-phone').fill('+972 54-123-4567');
  await expect(page.locator('#m-phone-err')).toBeHidden();
  await page.locator('#modal [type="submit"]').click();
  await expect(page.locator('#modal-success')).toBeVisible();
  expect(sent).toBe(1);
  await page.waitForTimeout(3500); // it used to disappear after 3 seconds
  await expect(page.locator('#modal-success')).toBeInViewport();
  await page.locator('.modal-close').click();
  await page.locator('.hero-cta .btn-primary').click();
  await expect(page.locator('#m-name')).toBeVisible();
  await expect(page.locator('#m-name')).toHaveValue('');
});

test('all pieces have the same photo size, and the portrait stays inside its section', async ({ page }) => {
  await expect(page.locator('#gallery button.portfolio-item')).toHaveCount(8);
  const sizes = await page.locator('#gallery .portfolio-item img').evaluateAll(imgs =>
    imgs.map(i => { const r = i.getBoundingClientRect(); return `${Math.round(r.width)}x${Math.round(r.height)}`; }));
  expect(new Set(sizes).size, sizes.join(' ')).toBe(1);
  const [photo, section] = [await page.locator('.about-photo').boundingBox(), await page.locator('#about').boundingBox()];
  expect(photo.y).toBeGreaterThan(section.y);
  expect(photo.y + photo.height).toBeLessThan(section.y + section.height);
  expect(photo.width).toBeLessThanOrEqual(380);
});

test('every photo on the page really loads', async ({ page }) => {
  await expect(page.locator('#gallery button.portfolio-item')).toHaveCount(8);
  const photos = page.locator('main img[src^="images/"]:visible');
  for (let i = 0; i < await photos.count(); i++) {
    await photos.nth(i).scrollIntoViewIfNeeded();
    await expect.poll(() => photos.nth(i).evaluate(el => el.naturalWidth), { message: await photos.nth(i).getAttribute('src') }).toBeGreaterThan(0);
  }
});

test('the contact form is folded behind a button, and the page end is short', async ({ page }, info) => {
  const form = page.locator('#contact-form');
  const toggle = page.locator('#form-toggle');
  await expect(form).toBeHidden();
  await expect(toggle).toHaveText('להשארת פרטים');
  const height = sel => page.locator(sel).evaluate(e => e.getBoundingClientRect().height);
  expect(await height('#contact')).toBeLessThan(info.project.name === 'mobile' ? 600 : 450);
  expect(await height('footer')).toBeLessThan(240);

  await toggle.click();
  await expect(form).toBeVisible();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('#cf-first')).toBeFocused();
  await expect(page.locator('#cf-first')).toBeInViewport();
  await page.fill('#cf-first', 'בדיקה');
  await toggle.click();
  await expect(form).toBeHidden();
  await toggle.click();
  await expect(page.locator('#cf-first')).toHaveValue('בדיקה');
});

test("the cookie notice steps aside while the form is being filled", async ({ page }) => {
  await page.evaluate(() => localStorage.removeItem("cookie-notice-ack"));
  await page.locator("footer [data-cookie-notice]").click();
  await expect(page.locator(".ck-notice")).toBeVisible();
  await page.locator("#form-toggle").focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#cf-first")).toBeFocused();
  await expect(page.locator(".ck-notice")).toBeHidden();
  await page.locator("#form-toggle").focus();
  await expect(page.locator(".ck-notice")).toBeVisible();
});

test('the floating buttons never cover the footer links', async ({ page }) => {
  await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
  const covered = await page.evaluate(() => {
    const box = e => e.getBoundingClientRect();
    const floats = [...document.querySelectorAll('.whatsapp-btn, .aw-trigger')].map(box);
    return [...document.querySelectorAll('footer a, footer button')].filter(e => {
      const a = box(e);
      return floats.some(b => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom);
    }).map(e => e.textContent);
  });
  expect(covered).toEqual([]);
});
