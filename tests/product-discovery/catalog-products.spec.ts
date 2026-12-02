// spec: specs/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Product Discovery', () => {
  test('Browse the product catalog', async ({ page }) => {
    // 1. Open the login page and sign in as standard_user using secret_sauce.
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.getByText('Products', { exact: true })).toBeVisible();

    const products = page.locator('[data-test="inventory-item"]');
    await expect(products).toHaveCount(6);

    for (let i = 0; i < 6; i += 1) {
      const product = products.nth(i);
      await expect(product.locator('[data-test="inventory-item-name"]')).not.toBeEmpty();
      await expect(product.locator('[data-test="inventory-item-desc"]')).not.toBeEmpty();
      await expect(product.locator('[data-test="inventory-item-price"]')).not.toBeEmpty();
      await expect(product.getByRole('button', { name: 'Add to cart' })).toBeVisible();
    }
  });
});
