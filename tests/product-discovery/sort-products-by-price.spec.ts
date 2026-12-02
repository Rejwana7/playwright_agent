// spec: specs/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Product Discovery', () => {
  test('Sort products from lowest to highest price', async ({ page }) => {
    // 1. Sign in as standard_user and select Price (low to high) from Sort products.
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    await page.getByRole('combobox', { name: 'Sort products' }).selectOption('lohi');

    await expect(page.getByRole('combobox', { name: 'Sort products' })).toHaveValue('lohi');
    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(6);

    const prices = page.locator('[data-test="inventory-item-price"]');
    const names = page.locator('[data-test="inventory-item-name"]');
    await expect(names.nth(0)).toHaveText('Sauce Labs Onesie');
    await expect(prices.nth(0)).toHaveText('$7.99');
    await expect(names.nth(1)).toHaveText('Sauce Labs Bike Light');
    await expect(prices.nth(1)).toHaveText('$9.99');

    const allPrices = await prices.allTextContents();
    const numericPrices = allPrices.map((price) => Number(price.replace('$', '')));
    expect(numericPrices).toEqual([...numericPrices].sort((a, b) => a - b));
  });
});
