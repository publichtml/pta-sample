// spec: Category CRUD Tests
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Category CRUD Tests', () => {
  test('should display category list', async ({ page }) => {
    // 1. Navigate to http://localhost:3000/categories
    await page.goto('http://localhost:3000/categories');
    
    // expect: The page should display the heading 'Categories'
    await expect(page.getByText('Categories')).toBeVisible();
    
    // expect: The page should show a 'New category' link
    await expect(page.getByText('New category')).toBeVisible();
  });
});