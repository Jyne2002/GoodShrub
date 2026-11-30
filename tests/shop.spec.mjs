import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('product navigation and cart persist across pages and reloads', async ({ page }) => {
  await page.goto('/');
  await page.getByText('Our teas', { exact: true }).click();
  await page.getByRole('link', { name: 'Ceylon Black' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Ceylon Black');
  await expect(page.getByText('Sold in packs of 12 cans. Minimum order: one pack.')).toBeVisible();
  await expect(page.getByText('$20.00', { exact: false })).toBeVisible();
  await expect(page.getByLabel('Quantity (12-packs)')).toHaveValue('1');
  await page.getByRole('button', { name: 'Decrease quantity' }).click();
  await expect(page.getByLabel('Quantity (12-packs)')).toHaveValue('1');
  await page.getByRole('button', { name: 'Increase quantity' }).click();
  await page.getByRole('button', { name: 'Add to cart' }).click();
  await page.getByRole('link', { name: 'View cart' }).click();
  await expect(page.getByText('$40.00')).toBeVisible();
  await page.reload();
  await expect(page.getByLabel('12-packs: 2')).toBeVisible();
  await page.getByRole('button', { name: 'Increase Ceylon Black quantity' }).click();
  await expect(page.getByText('$60.00')).toBeVisible();
  const inquiry = page.getByRole('link', { name: 'Ask about your cart' });
  await expect(inquiry).toHaveAttribute('href', /wa\.me\/94777708448/);
  expect(decodeURIComponent(await inquiry.getAttribute('href'))).toContain('Ceylon Black: 3 12-packs');
  await page.getByRole('button', { name: 'Decrease Ceylon Black quantity' }).click();
  await page.getByRole('button', { name: 'Decrease Ceylon Black quantity' }).click();
  await expect(page.getByLabel('12-packs: 1')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Decrease Ceylon Black quantity' })).toBeDisabled();
  await page.getByRole('button', { name: 'Remove' }).click();
  await expect(page.getByText('Nothing brewing here yet.')).toBeVisible();
});

test('cart icon shows the total packs and updates when cart quantities change', async ({ page }) => {
  await page.goto('/products/green-tea/');
  await page.locator('#quantity').fill('2');
  await page.getByRole('button', { name: 'Add to cart' }).click();
  await expect(page.getByRole('link', { name: 'Shopping cart, 2 items' })).toContainText('2');
  await page.getByRole('link', { name: 'Shopping cart, 2 items' }).click();
  await page.getByRole('button', { name: 'Increase Green Tea quantity' }).click();
  await expect(page.getByRole('link', { name: 'Shopping cart, 3 items' })).toContainText('3');
  await page.reload();
  await expect(page.getByRole('link', { name: 'Shopping cart, 3 items' })).toContainText('3');
});

test('assortment pack has a separate header button', async ({ page }) => {
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/');
    const assortmentLink = page.getByRole('link', { name: 'Assortment pack', exact: true });
    await expect(assortmentLink).toBeVisible();
    await expect(assortmentLink).toHaveAttribute('href', '/products/assortment-pack/');
    const [teasBox, assortmentBox] = await Promise.all([
      page.getByText('Our teas', { exact: true }).boundingBox(),
      assortmentLink.boundingBox(),
    ]);
    const teasCenterY = teasBox.y + teasBox.height / 2;
    const assortmentCenterY = assortmentBox.y + assortmentBox.height / 2;
    expect(Math.abs(teasCenterY - assortmentCenterY)).toBeLessThan(2);
    expect(assortmentBox.x).toBeGreaterThan(teasBox.x);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  await page.getByRole('link', { name: 'Assortment pack', exact: true }).click();
  await expect(page).toHaveURL(/\/products\/assortment-pack\/$/);
});

test('assortment artwork and details fill their screen sections', async ({ page, request }) => {
  for (const viewport of [{ width: 390, height: 844 }, { width: 712, height: 370 }, { width: 768, height: 900 }, { width: 1440, height: 900 }]) {
    await page.setViewportSize(viewport);
    await page.goto('/products/assortment-pack/');
    const header = await page.locator('.site-header').boundingBox();
    const cover = await page.locator('.assortment-cover-stage').boundingBox();
    const coverMain = await page.locator('.assortment-cover-main').boundingBox();
    const claims = await page.locator('.assortment-pack-claims').boundingBox();
    const details = await page.locator('.assortment-pack-details').boundingBox();
    const title = await page.locator('.assortment-cover-title').boundingBox();
    const sticker = await page.locator('.assortment-cover-sticker').boundingBox();
    await expect(page.getByRole('img', { name: 'Good Shrub', exact: true })).toBeVisible();
    await expect(page.locator('.assortment-cover-main img')).toHaveCount(2);
    await expect(page.locator('.assortment-flavor-band img')).toHaveCount(3);
    await expect(page.locator('.assortment-claim')).toHaveCount(3);
    await expect(page.locator('.assortment-claim-label')).toHaveText(['calories', 'sugar', 'sweeteners']);
    await expect(page.locator('.assortment-pack-details-artwork')).toHaveAttribute('src', '/assets/brand/assortment-pack-details.jpg');
    await expect(page.getByRole('img', { name: /Here’s the tea/ })).toBeVisible();
    expect(cover.y).toBeGreaterThanOrEqual(header.height - 1);
    expect(cover.y + cover.height).toBeLessThanOrEqual(viewport.height + 1);
    expect(title.y).toBeGreaterThanOrEqual(coverMain.y - 1);
    expect(title.y + title.height).toBeLessThanOrEqual(coverMain.y + coverMain.height + 1);
    expect(Math.abs((title.y + title.height / 2) - (sticker.y + sticker.height / 2))).toBeLessThan(30);
    expect(claims.y).toBeGreaterThanOrEqual(cover.y + cover.height - 1);
    expect(details.y).toBeGreaterThanOrEqual(claims.y + claims.height - 1);
    expect(Math.abs(details.height - viewport.height)).toBeLessThan(1);
    const detailsArtwork = await page.locator('.assortment-pack-details-artwork').boundingBox();
    expect(detailsArtwork.width).toBe(viewport.width);
    expect(Math.abs(detailsArtwork.height - viewport.height)).toBeLessThan(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  const imagePaths = [
    '/assets/brand/assortment-cover-elements/title-no-cal.png',
    '/assets/brand/assortment-cover-elements/sticker.png',
    '/assets/brand/assortment-cover-elements/flavor-ceylon.png',
    '/assets/brand/assortment-cover-elements/flavor-green.png',
    '/assets/brand/assortment-cover-elements/flavor-oolong.png',
    '/assets/brand/assortment-page-pattern.png',
    '/assets/brand/assortment-pack-details.jpg',
  ];
  for (const imagePath of imagePaths) {
    const imageResponse = await request.get(imagePath);
    expect(imageResponse.ok()).toBe(true);
    const isJpeg = imagePath.endsWith('.jpg');
    expect(imageResponse.headers()['content-type']).toContain(isJpeg ? 'image/jpeg' : 'image/png');
    expect((await imageResponse.body()).subarray(0, isJpeg ? 2 : 8).toString('hex')).toBe(isJpeg ? 'ffd8' : '89504e470d0a1a0a');
  }
});

test('contact form opens a WhatsApp message for the supplied number', async ({ page }) => {
  await page.goto('/contact/');
  await page.getByLabel('Name').fill('Tea Fan');
  await expect(page.getByLabel('Email')).toHaveCount(0);
  await page.getByLabel('Message').fill('Hello Goodshrub');
  const url = await page.evaluate(() => new Promise((resolve) => { window.open = (url) => resolve(url); document.querySelector('form').requestSubmit(); }));
  expect(url).toContain('https://wa.me/94777708448?text=');
  expect(decodeURIComponent(url)).toContain('Tea Fan');
  expect(decodeURIComponent(url)).not.toContain('Email:');
  expect(decodeURIComponent(url)).toContain('Hello Goodshrub');
});

test('shop pages fit mobile and desktop and pass accessibility checks', async ({ page }) => {
  for (const viewport of [{ width: 390, height: 844 }, { width: 1440, height: 900 }]) {
    await page.setViewportSize(viewport);
    for (const path of ['/', '/products/green-tea/', '/products/ceylon-black/', '/products/da-hong-pao/', '/cart/', '/contact/']) {
      await page.goto(path);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${path} at ${viewport.width}`).toBe(true);
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
      expect(results.violations, `${path} at ${viewport.width}`).toEqual([]);
    }
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/products/green-tea/');
  await page.screenshot({ path: 'test-results/product-desktop.png', fullPage: true });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/contact/');
  await page.screenshot({ path: 'test-results/contact-mobile.png', fullPage: true });
});
