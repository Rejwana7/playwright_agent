// spec: specs/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Checkout', () => {
  test('Review customer details and order totals', async ({ page }) => {
    // 1. Sign in as standard_user, add Sauce Labs Backpack, open the cart, and select Checkout.
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="checkout"]').click();

    await expect(page.getByText('Checkout: Your Information', { exact: true })).toBeVisible();

    // 2. Enter Ada, Lovelace, and 10001, then select Continue.
    // await page.locator('[data-test="firstName"]').fill('Ada');
    // await page.locator('[data-test="lastName"]').fill('Lovelace');
    // await page.locator('[data-test="postalCode"]').fill('10001');
    await page.getByRole('textbox', { name: 'First Name' }).fill('Ada');
await page.getByRole('textbox', { name: 'Last Name' }).fill('Lovelace');
await page.getByRole('textbox', { name: 'Zip/Postal Code' }).fill('10001');
    await page.getByRole('button', { name: 'Continue' }).click();

    await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
    await expect(page.getByText('Checkout: Overview', { exact: true })).toBeVisible();
    await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toBeVisible();
    await expect(page.locator('[data-test="inventory-item-price"]')).toHaveText('$29.99');
    await expect(page.getByText('Payment Information:', { exact: false })).toBeVisible();
    await expect(page.getByText('Shipping Information:', { exact: false })).toBeVisible();
    await expect(page.locator('[data-test="subtotal-label"]')).toHaveText('Item total: $29.99');
    await expect(page.locator('[data-test="tax-label"]')).toHaveText('Tax: $2.40');
    await expect(page.locator('[data-test="total-label"]')).toHaveText('Total: $32.39');
    await expect(page.getByRole('button', { name: 'Finish' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cancel' })).toBeVisible();
  });
});
