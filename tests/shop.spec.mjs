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
  const drawer = page.getByRole('dialog', { name: 'Your cart' });
  await expect(drawer.getByText('$5')).toBeVisible();
  await expect(drawer.locator('.cart-image img')).toHaveAttribute('src', '/assets/brand/ceylon-black-can.png');
  await page.reload();
  await page.getByRole('button', { name: 'Shopping cart, 2 items' }).click();
  await expect(page.getByRole('dialog', { name: 'Your cart' }).getByLabel('Cans: 2')).toBeVisible();
  await page.getByRole('button', { name: 'Increase Ceylon Black quantity' }).click();
  await expect(page.getByRole('dialog', { name: 'Your cart' }).getByText('$7.50')).toBeVisible();
  const inquiry = page.getByRole('dialog', { name: 'Your cart' }).getByRole('link', { name: 'Ask about your cart' });
  await expect(inquiry).toHaveAttribute('href', /wa\.me\/13648886830/);
  expect(decodeURIComponent(await inquiry.getAttribute('href'))).toContain('Ceylon Black: 3 cans');
  await page.getByRole('button', { name: 'Decrease Ceylon Black quantity' }).click();
  await page.getByRole('button', { name: 'Decrease Ceylon Black quantity' }).click();
  await expect(page.getByRole('dialog', { name: 'Your cart' }).getByLabel('Cans: 1')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Decrease Ceylon Black quantity' })).toBeDisabled();
  await page.getByRole('button', { name: 'Remove' }).click();
  await expect(page.getByText('Nothing brewing here yet.')).toBeVisible();
});

test('cart icon shows the total cans and updates when cart quantities change', async ({ page }) => {
  await page.goto('/products/green-tea/');
  await page.locator('#quantity').fill('2');
  await page.getByRole('button', { name: 'Add to cart' }).click();
  await expect(page.getByRole('button', { name: 'Shopping cart, 2 items' })).toContainText('2');
  await page.getByRole('button', { name: 'Shopping cart, 2 items' }).click();
  await expect(page.getByRole('dialog', { name: 'Your cart' })).toBeVisible();
  await page.getByRole('button', { name: 'Increase Green Tea quantity' }).click();
  await expect(page.getByRole('button', { name: 'Shopping cart, 3 items' })).toContainText('3');
  await page.getByRole('button', { name: 'Close cart' }).click();
  await expect(page.getByRole('dialog', { name: 'Your cart' })).not.toBeVisible();
  await page.reload();
  await expect(page.getByRole('button', { name: 'Shopping cart, 3 items' })).toContainText('3');
});

test('cart drawer closes with Escape and keeps its footer visible while scrolling', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 640 });
  await page.addInitScript(() => {
    localStorage.setItem('goodshrub-cart', JSON.stringify({
      'green-tea': 1,
      'ceylon-black': 1,
      'da-hong-pao': 1,
      'assortment-pack': 1,
    }));
  });
  await page.goto('/products/green-tea/');
  await page.getByRole('button', { name: 'Shopping cart, 4 items' }).click();
  const drawer = page.getByRole('dialog', { name: 'Your cart' });
  await expect(drawer).toBeVisible();
  await expect(drawer.getByRole('heading', { name: 'Your cart' })).toBeVisible();
  await expect(drawer.getByText('Subtotal')).toBeVisible();
  const accessibility = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(accessibility.violations).toEqual([]);
  const scrollArea = drawer.locator('.cart-drawer-scroll');
  const footer = drawer.locator('.cart-drawer-footer');
  expect(await scrollArea.evaluate((element) => element.scrollHeight > element.clientHeight)).toBe(true);
  const initialFooterY = (await footer.boundingBox()).y;
  await scrollArea.evaluate((element) => { element.scrollTop = element.scrollHeight; });
  await expect.poll(async () => (await footer.boundingBox()).y).toBe(initialFooterY);
  expect((await footer.boundingBox()).y + (await footer.boundingBox()).height).toBeLessThanOrEqual(640);
  await page.keyboard.press('Escape');
  await expect(drawer).not.toBeVisible();
});

test('empty cart Explore our teas opens the all-products page', async ({ page }) => {
  await page.goto('/products/green-tea/');
  await page.getByRole('button', { name: 'Shopping cart' }).click();
  await page.getByRole('dialog', { name: 'Your cart' }).getByRole('link', { name: 'Explore our teas' }).click();
  await expect(page).toHaveURL(/\/products\/$/);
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

  await expect(page.locator('#main').getByLabel('Cans: 15')).toBeVisible();
  await expect(page.locator('#main').getByLabel('Boxes: 1')).toBeVisible();
  await expect(page.locator('#main').getByText('$51.50')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Shopping cart, 16 items' })).toContainText('16');
  const savedCart = await page.evaluate(() => JSON.parse(localStorage.getItem('goodshrub-cart')));
  expect(savedCart).toEqual({ 'green-tea': 15, 'assortment-pack': 1 });
});

test('Assortment Pack remains a six-can product at $14', async ({ page }) => {
  await page.setViewportSize({ width: 1686, height: 864 });
  await page.goto('/products/assortment-pack/buy/');
  await expect(page.locator('.product-price')).toHaveText('$14 per box');
  await expect(page.getByLabel('Quantity (boxes)')).toHaveValue('1');
  await expect(page.getByRole('radio')).toHaveCount(0);
  const footerMetrics = await page.evaluate(() => {
    const footer = document.querySelector('.site-footer');
    return {
      documentHeight: document.documentElement.scrollHeight,
      footerBottom: footer.getBoundingClientRect().bottom + window.scrollY,
    };
  });
  expect(footerMetrics.documentHeight).toBeLessThanOrEqual(Math.ceil(footerMetrics.footerBottom + 1));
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

test('main headings and calls to action are centered on mobile while desktop headings remain left aligned', async ({ page }) => {
  const pages = [
    { path: '/', heading: '#home-title', topic: '.home-story-copy > .eyebrow', button: '.home-hero-actions .button' },
    { path: '/products/green-tea/', heading: '.product-info h1', topic: '.product-info > .eyebrow', button: '.purchase .button' },
    { path: '/our-story/', heading: '.story-why h1', topic: '.story-difference .story-section-subtitle', button: '.story-shop-all' },
    { path: '/contact/', heading: '.contact-intro h1', topic: '.contact-intro > .eyebrow', button: '.contact-card form .button' },
    { path: '/cart/', heading: '.page-intro h1', topic: '.page-intro > .eyebrow', button: '.empty-cart .button' },
  ];

  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/');
    const tagline = page.locator('.home-hero-tagline');
    await expect(tagline).toHaveCSS('white-space', 'nowrap');
    const fitsOnOneLine = await tagline.evaluate((element) => element.scrollWidth <= element.clientWidth);
    expect(fitsOnOneLine, `homepage tagline at ${width}px`).toBe(true);
  }

  await page.setViewportSize({ width: 390, height: 844 });
  for (const { path, heading, topic, button } of pages) {
    await page.goto(path);
    await expect(page.locator(heading)).toHaveCSS('text-align', 'center');
    await expect(page.locator(topic)).toHaveCSS('text-align', 'center');
    const isCentered = await page.locator(button).evaluate((element) => {
      const elementBounds = element.getBoundingClientRect();
      const parentBounds = element.parentElement.getBoundingClientRect();
      return Math.abs((elementBounds.left + elementBounds.right - parentBounds.left - parentBounds.right) / 2) < 1;
    });
    expect(isCentered, `${button} on ${path}`).toBe(true);
  }

  const navItems = [
    page.locator('.header-actions > .product-menu'),
    page.locator('.header-actions > .nav-link:nth-child(2)'),
    page.locator('.header-actions > .nav-link:nth-child(3)'),
  ];
  await page.goto('/products/');
  const navBounds = await Promise.all(navItems.map((item) => item.boundingBox()));
  const navCenters = navBounds.map(({ x, width }) => x + width / 2);
  expect(navCenters[1] - navCenters[0]).toBeCloseTo(navCenters[2] - navCenters[1], 0);
  expect((await page.locator('.site-header').boundingBox()).height).toBeLessThan(120);
  await page.locator('.product-menu > summary').click();
  await expect(page.locator('.product-submenu > summary')).toHaveCSS('justify-content', 'space-between');
  const dropdownFontSizes = await page.locator('.product-dropdown a, .product-submenu > summary')
    .evaluateAll((elements) => elements.map((element) => getComputedStyle(element).fontSize));
  expect(new Set(dropdownFontSizes).size).toBe(1);

  await page.setViewportSize({ width: 1440, height: 900 });
  for (const { path, heading } of pages) {
    await page.goto(path);
    await expect(page.locator(heading)).not.toHaveCSS('text-align', 'center');
  }
});
