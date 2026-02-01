// spec: Micropost CRUD Tests
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Micropost CRUD Tests', () => {
  test('should display micropost list', async ({ page }) => {
    // 1. Navigate to http://localhost:3000/microposts
    await page.goto('/microposts');

    // Verify the page displays the heading 'Microposts'
    await expect(page.locator('h1')).toContainText('Microposts');

    // Verify the page shows a 'New micropost' link
    await expect(page.locator('a:has-text("New micropost")')).toBeVisible();
  });
});
