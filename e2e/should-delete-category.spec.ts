// spec: Category CRUD Tests
// test: should delete a category

import { test, expect } from '@playwright/test';

test.describe('Category CRUD Tests', () => {
  test('should delete a category', async ({ page }) => {
    // 1. Navigate to http://localhost:3000/categories/new and create a category named 'ToDelete'
    await page.goto('http://localhost:3000/categories/new');

    // expect: The page should display the heading 'New category'
    await expect(page.getByRole('heading', { name: 'New category' })).toBeVisible();

    // expect: The page should show a textbox for 'Name'
    await expect(page.getByRole('textbox', { name: 'Name' })).toBeVisible();

    // expect: The page should show a 'Create Category' button
    await expect(page.getByRole('button', { name: 'Create Category' })).toBeVisible();

    // Enter 'ToDelete' in the Name field
    await page.getByRole('textbox', { name: 'Name' }).fill('ToDelete');

    // Click the 'Create Category' button
    await page.getByRole('button', { name: 'Create Category' }).click();

    // expect: The category should be created successfully
    await expect(page.getByText('Category was successfully created.')).toBeVisible();

    // expect: The page should show the category name 'ToDelete'
    await expect(page.getByText('ToDelete')).toBeVisible();

    // 2. Click the 'Destroy this category' button and confirm
    await page.getByRole('button', { name: 'Destroy this category' }).click();

    // expect: The page should display 'Category was successfully destroyed.'
    await expect(page.getByText('Category was successfully destroyed.')).toBeVisible();

    // expect: The page should be redirected to the categories list
    await expect(page).toHaveURL('http://localhost:3000/categories');

    // expect: The page should display the heading 'Categories'
    await expect(page.getByRole('heading', { name: 'Categories' })).toBeVisible();

    // expect: The ToDelete category should no longer be in the list
    const categoryList = page.locator('strong').filter({ hasText: 'Name:' });
    const count = await categoryList.count();
    for (let i = 0; i < count; i++) {
      const parentDiv = categoryList.nth(i).locator('..');
      const text = await parentDiv.textContent();
      expect(text).not.toContain('ToDelete');
    }
  });
});
