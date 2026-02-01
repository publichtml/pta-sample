// spec: specs/plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Homepage Tests', () => {
  test('should navigate to Category page from homepage', async ({ page }) => {
    // 1. Navigate to http://localhost:3000
    await page.goto('http://localhost:3000');

    // 2. Click on the 'Category' link
    await page.getByRole('link', { name: 'Category' }).click();

    // Verify the page URL should be http://localhost:3000/categories
    await page.waitForURL('http://localhost:3000/categories');
    expect(page.url()).toBe('http://localhost:3000/categories');

    // Verify the page should display the heading 'Categories'
    await expect(page.getByText('Categories')).toBeVisible();
  });
});
