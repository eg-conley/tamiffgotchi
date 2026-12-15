import { expect, test } from '@playwright/test';

test('renders the home screen', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('home screen', { exact: true })).toBeVisible();
});

test('renders the pet screen', async ({ page }) => {
  await page.goto('/pet');
  await expect(page.getByText('pet screen', { exact: true })).toBeVisible();
});
