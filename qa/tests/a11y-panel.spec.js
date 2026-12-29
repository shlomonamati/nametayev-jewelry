// Accessibility panel: the whole panel, including its close button, must stay on screen
const { test, expect } = require('@playwright/test');

const PAGES = ['/', '/articles/diamond-ring-guide.html'];
// Phone, small phone with the address bar showing, landscape phone, laptop
const SIZES = [[390, 844], [360, 520], [844, 390], [1280, 800]];

test.beforeEach(async ({ page }) => {
  await page.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  await page.addInitScript(() => localStorage.setItem('cookie-notice-ack', '1'));
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

for (const path of PAGES) {
  test(`the panel fits the screen at every size and text size: ${path}`, async ({ page }) => {
    await page.goto(path);
    for (const fontSize of ['100%', '170%']) {
      await page.evaluate(size => { document.documentElement.style.fontSize = size; }, fontSize);
      for (const [width, height] of SIZES) {
        const at = `${width}x${height} at ${fontSize}`;
        await page.setViewportSize({ width, height });
        await page.locator('#aw-trigger').click();
        await expect(page.locator('#aw-panel')).toHaveCSS('opacity', '1');
        await expect(page.locator('#aw-panel'), at).toBeInViewport({ ratio: 1 });
        await page.locator('#aw-close').click();
        await expect(page.locator('#aw-panel')).not.toHaveClass(/open/);
      }
    }
  });

  test(`inverted colors and contrast keep the button on screen: ${path}`, async ({ page }) => {
    await page.goto(path);
    for (const mode of ['aw-invert', 'aw-contrast']) {
      await page.evaluate(m => document.body.classList.add(m), mode);
      await expect(page.locator('#aw-trigger'), mode).toBeInViewport({ ratio: 1 });
      await page.evaluate(m => document.body.classList.remove(m), mode);
    }
  });
}
