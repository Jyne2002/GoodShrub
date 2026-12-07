import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('homepage introduces the range and links to the real shop pages', async ({ page }) => {
  const errors = [];
  const externalRequests = [];
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
  });
  page.on('request', (request) => {
    if (!request.url().startsWith('http://127.0.0.1:3100/')) externalRequests.push(request.url());
  });

  await page.goto('/');
  await expect(page).toHaveTitle('Good Shrub | Cold Brew Tea');
  await expect(page.getByRole('heading', { level: 1, name: 'Simply Better Brews' })).toBeVisible();
  await expect(page.getByText('Real tea leaves, carefully brewed and finished with fizz. Three distinct brews. One refreshingly different way to drink tea.')).toBeVisible();
  const heroBackground = await page.locator('.home-hero').evaluate((element) => ({
    base: getComputedStyle(element, '::before').backgroundImage,
    pattern: (() => {
      const style = getComputedStyle(element, '::after');
      return { image: style.backgroundImage, size: style.backgroundSize, left: style.left, right: style.right };
    })(),
    leftPattern: (() => {
      const layer = element.querySelector('.home-hero-left-pattern');
      const style = getComputedStyle(layer);
      return { image: style.backgroundImage, size: style.backgroundSize, filter: style.filter, opacity: style.opacity, clipPath: style.clipPath, maskImage: style.maskImage };
    })(),
    products: getComputedStyle(element.querySelector('.home-hero-products')).backgroundColor,
  }));
  expect(heroBackground.base).toContain('linear-gradient');
  expect(heroBackground.base).toContain('184, 197, 172');
  expect(heroBackground.base).toContain('255, 255, 255');
  expect(heroBackground.pattern.image).toContain('/assets/brand/pattern.png');
  expect(heroBackground.pattern.size).toBe('cover');
  expect(heroBackground.pattern.left).toBe('0px');
  expect(heroBackground.pattern.right).toBe('0px');
  expect(heroBackground.leftPattern.image).toContain('/assets/brand/pattern.png');
  expect(heroBackground.leftPattern.size).toBe('cover');
  expect(heroBackground.leftPattern.filter).toBe('brightness(0.78)');
  expect(heroBackground.leftPattern.opacity).toBe('0.45');
  expect(heroBackground.leftPattern.clipPath).toBe('none');
  expect(heroBackground.leftPattern.maskImage).toContain('linear-gradient');
  expect(heroBackground.products).toBe('rgba(0, 0, 0, 0)');
  expect(await page.locator('.home-hero').evaluate((element) => getComputedStyle(element).backgroundImage)).toBe('none');
  expect(await page.locator('.home-highlights').evaluate((element) => element.nextElementSibling.classList.contains('home-claims'))).toBe(true);
  const rangeBackground = await page.locator('.home-range-background').evaluate((element) => {
    const style = getComputedStyle(element, '::before');
    const range = element.getBoundingClientRect();
    const assortment = element.nextElementSibling.getBoundingClientRect();
    return {
      image: style.backgroundImage,
      size: style.backgroundSize,
      direction: style.transform,
      rangeBottom: range.bottom,
      assortmentTop: assortment.top,
    };
  });
  expect(rangeBackground.image).toContain('/assets/brand/brewing-pattern-mirrored.png');
  expect(rangeBackground.size).toBe('cover');
  expect(rangeBackground.direction).toBe('none');
  expect(Math.abs(rangeBackground.rangeBottom - rangeBackground.assortmentTop)).toBeLessThan(1);
  const storyBackground = await page.locator('.home-story').evaluate((element) => {
    const style = getComputedStyle(element, '::before');
    const bounds = element.getBoundingClientRect();
    return {
      image: style.backgroundImage,
      size: style.backgroundSize,
      opacity: style.opacity,
      left: bounds.left,
      width: bounds.width,
      viewportWidth: window.innerWidth,
    };
  });
  expect(storyBackground.image).toContain('/assets/brand/brewing-pattern-mirrored.png');
  expect(storyBackground.size).toBe('cover');
  expect(storyBackground.opacity).toBe('0.5');
  expect(storyBackground.left).toBe(0);
  expect(storyBackground.width).toBe(storyBackground.viewportWidth);
  await expect(page.locator('.home-hero-products img')).toHaveCount(3);
  const activeHeroCan = page.locator('.home-hero-products img[data-active="true"]');
  await expect(activeHeroCan).toHaveCount(1);
  await expect(activeHeroCan).toHaveAttribute('alt', 'Good Shrub Green Tea can');
  await expect(activeHeroCan).toHaveAttribute('src', '/assets/brand/green-tea-can.png');
  await expect(page.locator('.home-hero-copy')).toHaveCSS('color', 'rgb(32, 43, 33)');
  await expect(page.locator('.home-hero-copy h1 img')).toHaveCSS('filter', 'none');
  await expect(page.getByRole('link', { name: 'Shop now' })).toHaveCSS('background-color', 'rgb(52, 75, 59)');
  for (const [id, name] of [['green-tea', 'Green Tea'], ['ceylon-black', 'Ceylon Black'], ['da-hong-pao', 'Da Hong Pao']]) {
    const card = page.locator(`.home-tea-card[href="/products/${id}/"]`);
    await expect(card.locator('.home-tea-footer')).toContainText('$2.50 per can');
    await expect(card).toHaveAccessibleName(`Explore ${name}`);
    await expect(card.locator('.home-tea-card-explore')).toHaveText('Explore');
    await expect(card.locator('.home-tea-card-explore')).toHaveCSS('border-top-color', 'rgb(52, 75, 59)');
    const image = page.locator(`.home-tea-card img[alt="Good Shrub ${name} can"]`);
    await expect(image).toHaveAttribute('src', `/assets/brand/${id}-can.png`);
    await expect(image).toHaveCSS('object-fit', 'contain');
    await expect(image).toHaveCSS('transition-property', 'none');
    const imageBox = await image.boundingBox();
    const artBox = await image.locator('xpath=..').boundingBox();
    expect(Math.abs(imageBox.height - artBox.height)).toBeLessThanOrEqual(1);
  }
  await page.locator('.home-tea-card img').evaluateAll((images) => images.forEach((image) => { image.loading = 'eager'; }));
  await expect.poll(() => page.locator('.home-tea-card img').evaluateAll((images) => images.every((image) => image.complete && image.naturalHeight === 1369))).toBe(true);
  const circleBoxes = await page.locator('.home-claims .assortment-claim').evaluateAll((circles) => circles.map((circle) => circle.getBoundingClientRect().toJSON()));
  const teasTitleBox = await page.locator('#teas-title').boundingBox();
  expect(teasTitleBox.y - Math.max(...circleBoxes.map((circle) => circle.bottom))).toBeLessThan(120);
  const storyImage = page.locator('.home-story-visual img[data-active="true"]');
  await expect(storyImage).toHaveAttribute('src', /home-story-(da-hong-pao|ceylon-black)\.jpeg/);
  await expect(storyImage).toHaveAttribute('width', /^(1086|1122)$/);
  await expect(storyImage).toHaveAttribute('height', /^(1402|1448)$/);
  await expect(storyImage).toHaveCSS('object-fit', 'cover');
  await expect(storyImage).toHaveCSS('transition-property', 'transform');
  await expect(storyImage).toHaveCSS('transition-duration', '0.45s');
  await expect(page.locator('.home-story-progress-fill')).toHaveCSS('animation-name', 'home-story-progress');
  await expect(page.locator('.home-story-progress-fill')).toHaveCSS('animation-duration', '5s');
  const storyImageBox = await storyImage.boundingBox();
  const storyFrameBox = await page.locator('.home-story-visual').boundingBox();
  expect(storyImageBox.width / storyFrameBox.width).toBeCloseTo(1, 1);
  expect(storyImageBox.height / storyFrameBox.height).toBeCloseTo(1, 1);
  expect(storyFrameBox.width).toBeLessThanOrEqual(440);
  const storyCopyBox = await page.locator('.home-story-copy').boundingBox();
  expect(storyCopyBox.y).toBeCloseTo(storyFrameBox.y, 0);
  const storyImageBoxes = await page.locator('.home-story-visual img').evaluateAll((images) => images.map((image) => {
    const { width, height } = image.getBoundingClientRect();
    return { width, height };
  }));
  expect(storyImageBoxes).toHaveLength(2);
  expect(storyImageBoxes[0].width).toBe(storyImageBoxes[1].width);
  expect(storyImageBoxes[0].height).toBe(storyImageBoxes[1].height);
  const storySpacing = await page.locator('.home-story').evaluate((section) => ({
    topPadding: parseFloat(getComputedStyle(section).paddingTop),
    bottomPadding: parseFloat(getComputedStyle(section).paddingBottom),
  }));
  expect(storySpacing.topPadding).toBeLessThan(40);
  expect(storySpacing.bottomPadding).toBeLessThan(60);
  const brewTopPadding = await page.locator('.home-brew').evaluate((section) => parseFloat(getComputedStyle(section).paddingTop));
  expect(brewTopPadding).toBeLessThan(70);
  await expect(page.locator('.home-story-visual')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await expect(page.getByText('Now available', { exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Shop now' })).toHaveAttribute('href', '/products/');
  await expect(page.locator('.home-tea-card')).toHaveCount(3);
  await expect(page.locator('.home-all-teas')).toHaveCount(0);
  await expect(page.locator('.home-tea-card a')).toHaveCount(0);
  const firstTeaCard = page.locator('.home-tea-card').first();
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await firstTeaCard.hover();
  await expect.poll(() => firstTeaCard.evaluate((card) => getComputedStyle(card).transform)).not.toBe('none');
  await expect(firstTeaCard.locator('.home-tea-art img')).toHaveCSS('transform', 'none');
  await expect(page.getByRole('heading', { name: 'Good things come in six.' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Old-world leaves. A refreshingly new feeling.' })).toBeVisible();
  await expect(page.locator('.home-tea-card[href="/products/green-tea/"]')).toHaveCount(1);
  await expect(page.locator('.home-claims .assortment-claim')).toHaveCount(3);
  await expect(page.locator('.home-discovery-can img')).toHaveCount(6);
  await expect(page.locator('.home-discovery-prices')).toContainText('$14');
  await expect(page.locator('.home-discovery-prices')).toContainText('$2.50');
  const assortmentLink = page.getByRole('link', { name: 'Explore the Assortment Pack' });
  await expect(assortmentLink).toHaveAttribute('href', '/products/assortment-pack/buy/');
  await expect(assortmentLink).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  const teaSection = await page.locator('.home-teas').boundingBox();
  const assortmentSection = await page.locator('.home-discovery').boundingBox();
  expect(assortmentSection.y - (teaSection.y + teaSection.height)).toBeLessThan(45);
  await expect(page.locator('.home-faq-list details')).toHaveCount(3);
  await expect(page.locator('.product-menu summary')).toHaveText('Our Tea');
  const navLinks = page.locator('.header-actions > .nav-link');
  await expect(navLinks).toHaveText(['Discover', 'Our story', 'Where to buy']);
  await expect(navLinks.nth(0)).toHaveAttribute('href', '/#our-teas');
  await expect(navLinks.nth(1)).toHaveAttribute('href', '/#our-story');
  await expect(navLinks.nth(2)).toHaveAttribute('href', '/#where-to-buy');
  await expect(page.getByRole('link', { name: 'Contact us' })).toHaveAttribute('href', '/contact/');
  await expect(page.locator('.product-dropdown a')).toHaveCount(5);
  await page.goto('/products/');
  await expect(page.locator('.product-card-art img')).toHaveCount(4);
  await expect(page.locator('.product-card')).toHaveCount(4);
  await expect(page.locator('.product-card a')).toHaveCount(0);
  for (const [id, name] of [['green-tea', 'Green Tea'], ['ceylon-black', 'Ceylon Black'], ['da-hong-pao', 'Da Hong Pao']]) {
    const card = page.locator(`.product-card[href="/products/${id}/"]`);
    await expect(card).toHaveAccessibleName(`Explore ${name}`);
    await expect(card.locator('.product-card-explore')).toHaveText('Explore');
    await expect(card.locator('.product-card-explore')).toHaveCSS('border-top-color', 'rgb(52, 75, 59)');
    await expect(card.locator('.product-card-footer')).toContainText('$2.50 per can');
    const tile = page.locator(`.product-card-art img[src="/assets/brand/${id}-can.png"]`);
    await expect(tile).toHaveCount(1);
    await expect(tile).toHaveCSS('transition-property', 'none');
    const tileBox = await tile.locator('xpath=..').boundingBox();
    const imageBox = await tile.boundingBox();
    expect(imageBox.height).toBeLessThan(tileBox.height);
    expect(imageBox.height).toBeGreaterThan(tileBox.height * .9);
    expect(Math.abs(tileBox.x + tileBox.width / 2 - (imageBox.x + imageBox.width / 2))).toBeLessThanOrEqual(1);
  }
  const assortmentCard = page.locator('.product-card[href="/products/assortment-pack/buy/"]');
  await expect(assortmentCard).toHaveAccessibleName('Explore Assortment Pack');
  await expect(assortmentCard.locator('.product-card-explore')).toHaveText('Explore');
  const firstProductCard = page.locator('.product-card').first();
  await firstProductCard.hover();
  await expect.poll(() => firstProductCard.evaluate((card) => getComputedStyle(card).transform)).not.toBe('none');
  await expect(firstProductCard.locator('.product-card-art img')).toHaveCSS('transform', 'none');
  await page.locator('img').evaluateAll((images) => images.forEach((image) => { image.loading = 'eager'; }));
  await expect.poll(() => page.locator('img').evaluateAll((images) => images.every((image) => image.complete && image.naturalWidth > 0))).toBe(true);
  await firstProductCard.click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Green Tea');
  await page.goto('/products/');
  await page.locator('.product-card[href="/products/assortment-pack/buy/"] h2').click();
  await expect(page).toHaveURL(/\/products\/assortment-pack\/buy\/$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Assortment Pack');
  expect(errors).toEqual([]);
  expect(externalRequests).toEqual([]);
});

test('Our Story photos slide with their progress indicator', async ({ page }) => {
  await page.goto('/');
  const storyImage = page.locator('.home-story-visual img[data-active="true"]');
  const progressBar = page.locator('.home-story-progress-fill');
  await expect(progressBar).toHaveCount(1);
  const initialSource = await storyImage.getAttribute('src');
  expect([
    '/assets/brand/home-story-da-hong-pao.jpeg',
    '/assets/brand/home-story-ceylon-black.jpeg',
  ]).toContain(initialSource);

  await expect(storyImage).not.toHaveAttribute('src', initialSource, { timeout: 5500 });
  await expect(page.locator('.home-story-visual img[data-slide-state="previous"]')).toHaveAttribute('src', initialSource);
  await expect(storyImage).toHaveAttribute('data-slide-state', 'active');
  const nextSource = await storyImage.getAttribute('src');
  expect(nextSource).not.toBe(initialSource);
  await expect(storyImage).toHaveAttribute('src', initialSource, { timeout: 5500 });
});

test('homepage rotates through the individual tea cans every two seconds', async ({ page }) => {
  await page.goto('/');
  const can = page.locator('.home-hero-products img[data-active="true"]');

  await expect(can).toHaveAttribute('src', '/assets/brand/green-tea-can.png');
  await expect(can).toHaveAttribute('alt', 'Good Shrub Green Tea can');
  await expect(can).toHaveCSS('object-fit', 'contain');
  await expect(can).toHaveCSS('object-position', '50% 0%');
  await expect(can).toHaveCSS('clip-path', 'inset(0px 0px 20%)');
  const angle = await can.evaluate((image) => {
    const matrix = new DOMMatrixReadOnly(getComputedStyle(image).transform);
    return Math.atan2(matrix.b, matrix.a) * 180 / Math.PI;
  });
  expect(angle).toBeCloseTo(0, 0);
  await expect(page.locator('.home-hero-products a')).toHaveCount(0);
  await expect(can).toHaveAttribute('src', '/assets/brand/ceylon-black-can.png', { timeout: 3000 });
  await expect(can).toHaveAttribute('src', '/assets/brand/da-hong-pao-can.png', { timeout: 3000 });
});

test('Assortment Pack is featured on the homepage and available to order', async ({ page }) => {
  const response = await page.goto('/products/assortment-pack/');
  expect(response.status()).toBe(404);
  await page.goto('/#assortment');
  await expect(page.getByRole('heading', { name: 'Good things come in six.' })).toBeVisible();
  await expect(page.locator('.home-discovery-can img')).toHaveCount(6);
  await expect(page.locator('.home-discovery-prices')).toContainText('$14');
  const assortmentLink = page.getByRole('link', { name: 'Explore the Assortment Pack' });
  await assortmentLink.hover();
  await expect.poll(() => assortmentLink.evaluate((link) => getComputedStyle(link).transform)).not.toBe('none');
  await expect(assortmentLink).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  await assortmentLink.click();
  await expect(page).toHaveURL(/\/products\/assortment-pack\/buy\/$/);
  await expect(page.getByRole('heading', { name: 'Assortment Pack' })).toBeVisible();
  await expect(page.locator('.product-price')).toHaveText('$14 per box');
});

test('homepage fits mobile and desktop widths without horizontal scrolling', async ({ page }) => {
  for (const width of [320, 360, 390, 600, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `No horizontal scrolling at ${width}px`).toBe(true);
    const heading = await page.getByRole('heading', { level: 1 }).boundingBox();
    expect(heading.x).toBeGreaterThanOrEqual(0);
    expect(heading.x + heading.width).toBeLessThanOrEqual(width);
    const heroPanel = await page.locator('.home-hero-products').boundingBox();
    const heroCan = await page.locator('.home-hero-products img[data-active="true"]').boundingBox();
    const hero = await page.locator('.home-hero').boundingBox();
    await expect(page.locator('.home-hero-products')).toHaveCSS('overflow', 'hidden');
    if (width <= 600) {
      const storyLayout = await page.locator('.home-story').evaluate((section) => ({
        frame: section.querySelector('.home-story-visual').getBoundingClientRect().toJSON(),
        copy: section.querySelector('.home-story-copy').getBoundingClientRect().toJSON(),
        patternOpacity: getComputedStyle(section, '::before').opacity,
      }));
      expect(storyLayout.copy.top).toBeGreaterThan(storyLayout.frame.bottom);
      expect(storyLayout.frame.width).toBeGreaterThan(width * 0.65);
      expect(storyLayout.patternOpacity).toBe('0.24');
      const mobileProductBackground = await page.locator('.home-hero-products').evaluate((element) => ({
        color: getComputedStyle(element).backgroundColor,
      }));
      expect(mobileProductBackground.color).toBe('rgba(0, 0, 0, 0)');
      await expect(page.locator('.home-hero-copy')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
      await expect(page.locator('.home-hero-copy', { has: page.locator('h1') })).toHaveCSS('color', 'rgb(32, 43, 33)');
      const mobilePattern = await page.locator('.home-hero').evaluate((element) => {
        const style = getComputedStyle(element, '::before');
        const bounds = element.getBoundingClientRect();
        return {
          image: style.backgroundImage,
          size: style.backgroundSize,
          filter: style.filter,
          opacity: style.opacity,
          left: bounds.left,
          width: bounds.width,
        };
      });
      expect(mobilePattern.image).toContain('/assets/brand/pattern.png');
      expect(mobilePattern.size).toBe('cover');
      expect(mobilePattern.filter).toBe('brightness(0.78)');
      expect(mobilePattern.opacity).toBe('0.35');
      expect(mobilePattern.left).toBe(0);
      expect(mobilePattern.width).toBe(width);
    }
    expect(heroCan.y).toBeGreaterThan(heroPanel.y);
    expect(heroCan.height).toBeGreaterThan(heroPanel.height);
    expect(heroCan.y + heroCan.height).toBeGreaterThan(heroPanel.y + heroPanel.height);
    for (const claim of await page.locator('.home-claims .assortment-claim').all()) {
      const box = await claim.boundingBox();
      expect(Math.abs(box.width - box.height)).toBeLessThanOrEqual(1);
    }
  }
});

test('homepage passes accessibility checks on desktop and mobile', async ({ page }) => {
  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    await page.setViewportSize(viewport);
    await page.goto('/');
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(results.violations).toEqual([]);
  }
});
