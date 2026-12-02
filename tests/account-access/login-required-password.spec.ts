// spec: specs/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Account Access', () => {
  test('Login requires a password', async ({ page }) => {
    // 1. Open https://www.saucedemo.com/ in a clean browser context.
    await page.goto('https://www.saucedemo.com/');
    await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();

    // 2. Enter standard_user in Username, leave Password blank, and click Login.
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="login-button"]').click();

    await expect(page.locator('[data-test="error"]')).toContainText('Password is required');
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });
});
