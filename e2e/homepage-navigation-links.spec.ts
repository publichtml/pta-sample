// spec: Homepage Tests
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Homepage Tests', () => {
  test('should display homepage with navigation links', async ({ page }) => {
    // 1. Navigate to http://localhost:3000
    await page.goto('http://localhost:3000');

    // expect: The page should display the heading 'Welocome'
    await expect(page.getByRole('heading', { name: 'Welocome' })).toBeVisible();

    // expect: The page should show a link to 'Micropost'
    await expect(page.getByRole('link', { name: 'Micropost' })).toBeVisible();

    // expect: The page should show a link to 'Category'
    await expect(page.getByRole('link', { name: 'Category' })).toBeVisible();
  });
});
