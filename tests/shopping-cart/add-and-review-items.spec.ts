// spec: specs/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Shopping Cart', () => {
  test('Add products and review cart', async ({ page }) => {
    // 1. Sign in as standard_user and add Sauce Labs Backpack and Sauce Labs Bike Light from the catalog.
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('2');

    // 2. Open the cart.
    await page.locator('[data-test="shopping-cart-link"]').click();

    const items = page.locator('[data-test="inventory-item"]');
    await expect(items).toHaveCount(2);
    await expect(items.nth(0).locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Backpack');
    await expect(items.nth(0).locator('[data-test="item-quantity"]')).toHaveText('1');
    await expect(items.nth(0).locator('[data-test="inventory-item-price"]')).toHaveText('$29.99');
    await expect(items.nth(1).locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Bike Light');
    await expect(items.nth(1).locator('[data-test="item-quantity"]')).toHaveText('1');
    await expect(items.nth(1).locator('[data-test="inventory-item-price"]')).toHaveText('$9.99');
    await expect(page.getByRole('button', { name: 'Continue Shopping' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Checkout' })).toBeVisible();
  });
});
