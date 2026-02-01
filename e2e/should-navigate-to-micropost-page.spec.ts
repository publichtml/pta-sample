// spec: specs/plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Homepage Tests', () => {
  test('should navigate to Micropost page from homepage', async ({ page }) => {
    // 1. Navigate to http://localhost:3000
    await page.goto('http://localhost:3000');

    // 2. Click on the 'Micropost' link
    await page.getByRole('link', { name: 'Micropost' }).click();

    // Verify the page URL should be http://localhost:3000/microposts
    await page.waitForURL('http://localhost:3000/microposts');
    expect(page.url()).toBe('http://localhost:3000/microposts');

    // Verify the page should display the heading 'Microposts'
    await expect(page.getByText('Microposts')).toBeVisible();
  });
});
