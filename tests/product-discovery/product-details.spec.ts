// spec: specs/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Product Discovery', () => {
  test('Open product details and return to catalog', async ({ page }) => {
    // 1. Sign in as standard_user and open the Sauce Labs Backpack product details from the catalog.
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    await page.locator('[data-test="item-4-title-link"]').click();

    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Backpack');
    await expect(page.locator('[data-test="inventory-item-desc"]')).not.toBeEmpty();
    await expect(page.locator('[data-test="inventory-item-price"]')).toHaveText('$29.99');
    await expect(page.getByRole('button', { name: 'Add to cart' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Back to products' })).toBeVisible();

    // 2. Select Back to products.
    await page.getByRole('button', { name: 'Back to products' }).click();
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
  });
});
