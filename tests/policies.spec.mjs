import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const policies = [
  {
    name: 'Return & Refund Policy',
    href: '/return-policy/',
    title: 'Return & Refund Policy | Good Shrub',
  },
  {
    name: 'Privacy Policy',
    href: '/privacy-policy/',
    title: 'Privacy Policy | Good Shrub',
  },
  {
    name: 'Business Terms & Conditions',
    href: '/terms-and-conditions/',
    title: 'Business Terms & Conditions | Good Shrub',
  },
];

test('footer displays visible text-only policy links on existing pages across desktop and mobile', async ({ page }) => {
  for (const route of ['/', '/products/', '/contact/']) {
    for (const width of [390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);

      const footer = page.locator('.site-footer');
      await expect(footer).toBeVisible();

      for (const policy of policies) {
        const link = footer.getByRole('link', { name: policy.name, exact: true });
        await expect(link).toBeVisible();
        await expect(link).toHaveAttribute('href', policy.href);
        await expect(link).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
        await expect(link).toHaveCSS('border-top-width', '0px');
        const box = await link.boundingBox();
        expect(box.width).toBeGreaterThan(70);
        expect(box.height).toBeGreaterThan(16);
        expect(box.x).toBeGreaterThanOrEqual(0);
        expect(box.x + box.width).toBeLessThanOrEqual(width);
      }

      const layoutMetrics = await page.evaluate(() => {
        const footerBox = document.querySelector('.site-footer').getBoundingClientRect();
        return {
          noHorizontalScroll: document.documentElement.scrollWidth <= window.innerWidth,
          documentHeight: document.documentElement.scrollHeight,
          footerBottom: footerBox.bottom + window.scrollY,
        };
      });

      expect(layoutMetrics.noHorizontalScroll, `No horizontal scroll on ${route} at ${width}px`).toBe(true);
      if (route === '/') {
        expect(layoutMetrics.documentHeight).toBeLessThanOrEqual(Math.ceil(layoutMetrics.footerBottom + 1));
      }
    }
  }
});

test('clicking footer policy links navigates to accessible, error-free policy pages', async ({ page }) => {
  const errors = [];
  const externalRequests = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
  });
  page.on('request', (request) => {
    if (!request.url().startsWith('http://127.0.0.1:3100/')) externalRequests.push(request.url());
  });

  for (const policy of policies) {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    const footerLink = page.locator('.site-footer').getByRole('link', { name: policy.name, exact: true });
    await footerLink.click();

    await expect(page).toHaveURL(new RegExp(`${policy.href}$`));
    await expect(page).toHaveTitle(policy.title);
    await expect(page.getByRole('heading', { level: 1 })).toContainText(policy.name);
    await expect(page.locator('.policy-section').first()).toBeVisible();
    await expect(page.getByText('Akbar Brothers (Pvt) Ltd').first()).toBeVisible();
    await expect(page.locator('#main a[href="mailto:hello@goodshrub.com"]').first()).toBeVisible();

    const accessibilityResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityResults.violations, `Axe violations on ${policy.href}`).toEqual([]);

    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const overflowInfo = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        overflowing: [...document.querySelectorAll('*')]
          .filter((el) => el.getBoundingClientRect().right > window.innerWidth + 0.5)
          .slice(0, 5)
          .map((el) => `${el.tagName}.${el.className}:${Math.round(el.getBoundingClientRect().right)}`),
      }));
      expect(
        overflowInfo.scrollWidth,
        `No horizontal scroll on ${policy.href} at ${width}px (${overflowInfo.overflowing.join(', ')})`,
      ).toBeLessThanOrEqual(overflowInfo.innerWidth);
    }
  }

  expect(errors).toEqual([]);
  expect(externalRequests).toEqual([]);
});
