import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('product navigation and cart persist across pages and reloads', async ({ page }) => {
  await page.goto('/');
  await page.locator('.home-tea-card[data-product-id="ceylon-black"] h3').click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Ceylon Black');
  await expect(page.locator('.product-visual img')).toHaveAttribute('src', '/assets/brand/ceylon-black-can.png');
  await expect(page.locator('.visual-label')).toHaveCount(0);
  const productVisual = await page.locator('.product-visual').boundingBox();
  const productCan = await page.locator('.product-visual img').boundingBox();
  expect(productCan.height).toBeGreaterThan(390);
  expect(productCan.height).toBeLessThanOrEqual(480);
  expect(productCan.height).toBeLessThan(productVisual.height * .8);
  await expect(page.locator('.product-price')).toHaveText('$2.50 per can');
  await expect(page.getByRole('radio')).toHaveCount(0);
  await expect(page.getByText('Choose your size')).toHaveCount(0);
  await expect(page.getByLabel('Quantity (cans)')).toHaveValue('1');
  await page.getByRole('button', { name: 'Decrease quantity' }).click();
  await expect(page.getByLabel('Quantity (cans)')).toHaveValue('1');
  await page.getByRole('button', { name: 'Increase quantity' }).click();
  await page.getByRole('button', { name: 'Add to cart' }).click();
  await page.getByRole('link', { name: 'View cart' }).click();
  await expect(page.getByText('$5')).toBeVisible();
  await expect(page.locator('.cart-image img')).toHaveAttribute('src', '/assets/brand/ceylon-black-can.png');
  await page.reload();
  await expect(page.getByLabel('Cans: 2')).toBeVisible();
  await page.getByRole('button', { name: 'Increase Ceylon Black quantity' }).click();
  await expect(page.getByText('$7.50')).toBeVisible();
  const inquiry = page.getByRole('link', { name: 'Ask about your cart' });
  await expect(inquiry).toHaveAttribute('href', /wa\.me\/13648886830/);
  expect(decodeURIComponent(await inquiry.getAttribute('href'))).toContain('Ceylon Black: 3 cans');
  await page.getByRole('button', { name: 'Decrease Ceylon Black quantity' }).click();
  await page.getByRole('button', { name: 'Decrease Ceylon Black quantity' }).click();
  await expect(page.getByLabel('Cans: 1')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Decrease Ceylon Black quantity' })).toBeDisabled();
  await page.getByRole('button', { name: 'Remove' }).click();
  await expect(page.getByText('Nothing brewing here yet.')).toBeVisible();
});

test('cart icon shows the total cans and updates when cart quantities change', async ({ page }) => {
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

test('legacy saved six-pack carts migrate to individual cans without changing the Assortment Pack', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('goodshrub-cart-packs', JSON.stringify({
      'green-tea': 2,
      'green-tea:single': 3,
      'assortment-pack': 1,
    }));
  });
  await page.goto('/cart/');

  await expect(page.getByLabel('Cans: 15')).toBeVisible();
  await expect(page.getByLabel('Boxes: 1')).toBeVisible();
  await expect(page.getByText('$51.50')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Shopping cart, 16 items' })).toContainText('16');
  const savedCart = await page.evaluate(() => JSON.parse(localStorage.getItem('goodshrub-cart')));
  expect(savedCart).toEqual({ 'green-tea': 15, 'assortment-pack': 1 });
});

test('Assortment Pack remains a six-can product at $14', async ({ page }) => {
  await page.goto('/products/assortment-pack/buy/');
  await expect(page.locator('.product-price')).toHaveText('$14 per box');
  await expect(page.getByLabel('Quantity (boxes)')).toHaveValue('1');
  await expect(page.getByRole('radio')).toHaveCount(0);
});

test('Our Tea dropdown and Discover link reach their intended destinations', async ({ page }) => {
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/products/');
    const menu = page.locator('.product-menu');
    await expect(menu.locator('summary')).toHaveText('Our Tea');
    const navLinks = page.locator('.header-actions > .nav-link');
    await expect(navLinks).toHaveText(['Discover', 'Our story', 'Where to buy']);
    await expect(navLinks.nth(0)).toHaveAttribute('href', '/#our-teas');
    await expect(navLinks.nth(1)).toHaveAttribute('href', '/#our-story');
    await expect(navLinks.nth(2)).toHaveAttribute('href', '/#where-to-buy');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

    if (width < 600) {
      await menu.locator('summary').focus();
      await menu.locator('summary').press('Enter');
    } else {
      await menu.locator('summary').hover();
    }
    const dropdown = menu.locator('.product-dropdown');
    for (const name of ['All products', 'Green Tea', 'Ceylon Black', 'Da Hong Pao', 'Assortment pack']) {
      await expect(dropdown.getByRole('link', { name, exact: true })).toBeVisible();
    }
    await expect(dropdown.getByRole('link', { name: 'All products', exact: true })).toHaveAttribute('href', '/products/');
    await expect(dropdown.getByRole('link', { name: 'Assortment pack', exact: true })).toHaveAttribute('href', '/#assortment');

    if (width < 600) {
      await menu.locator('summary').press('Enter');
    } else {
      await page.locator('.products-intro h1').hover();
    }
    await navLinks.nth(0).click();
    await expect(page).toHaveURL(/\/#our-teas$/);
    await expect(page.getByRole('heading', { name: 'Find your kind of fizz.' })).toBeVisible();
  }
});

test('contact form opens a WhatsApp message for the supplied number', async ({ page }) => {
  await page.goto('/contact/');
  await page.getByLabel('Name').fill('Tea Fan');
  await expect(page.getByLabel('Email')).toHaveCount(0);
  await page.getByLabel('Message').fill('Hello Goodshrub');
  const url = await page.evaluate(() => new Promise((resolve) => { window.open = (url) => resolve(url); document.querySelector('form').requestSubmit(); }));
  expect(url).toContain('https://wa.me/13648886830?text=');
  expect(decodeURIComponent(url)).toContain('Tea Fan');
  expect(decodeURIComponent(url)).not.toContain('Email:');
  expect(decodeURIComponent(url)).toContain('Hello Goodshrub');
});

test('shop pages fit mobile and desktop and pass accessibility checks', async ({ page }) => {
  for (const viewport of [{ width: 390, height: 844 }, { width: 1440, height: 900 }]) {
    await page.setViewportSize(viewport);
    for (const path of ['/', '/products/green-tea/', '/products/ceylon-black/', '/products/da-hong-pao/', '/products/assortment-pack/buy/', '/cart/', '/contact/']) {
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
