import { test, expect } from '@playwright/test';

test('homepage has correct title', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Example Domain/);
});

test('homepage has heading', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Example Domain' })).toBeVisible();
});
