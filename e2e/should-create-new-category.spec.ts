// spec: Category CRUD Tests
// test: should create a new category

import { test, expect } from '@playwright/test';

test.describe('Category CRUD Tests', () => {
  test('should create a new category', async ({ page }) => {
    // 1. Navigate to http://localhost:3000/categories/new
    await page.goto('http://localhost:3000/categories/new');

    // expect: The page should display the heading 'New category'
    await expect(page.getByRole('heading', { name: 'New category' })).toBeVisible();

    // expect: The page should show a textbox for 'Name'
    await expect(page.getByRole('textbox', { name: 'Name' })).toBeVisible();

    // expect: The page should show a 'Create Category' button
    await expect(page.getByRole('button', { name: 'Create Category' })).toBeVisible();

    // 2. Enter 'Technology' in the Name field
    await page.getByRole('textbox', { name: 'Name' }).fill('Technology');

    // expect: The Name field should contain 'Technology'
    await expect(page.getByRole('textbox', { name: 'Name' })).toHaveValue('Technology');

    // 3. Click the 'Create Category' button
    await page.getByRole('button', { name: 'Create Category' }).click();

    // expect: The page should display 'Category was successfully created.'
    await expect(page.getByText('Category was successfully created.')).toBeVisible();

    // expect: The page should show the category name 'Technology'
    await expect(page.getByText('Technology')).toBeVisible();
  });
});
