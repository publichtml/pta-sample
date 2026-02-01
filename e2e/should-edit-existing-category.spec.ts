// spec: Category CRUD Tests
// test: should edit an existing category

import { test, expect } from '@playwright/test';

test.describe('Category CRUD Tests', () => {
  test('should edit an existing category', async ({ page }) => {
    // 1. Navigate to http://localhost:3000/categories/new and create a category named 'Sports'
    await page.goto('http://localhost:3000/categories/new');

    // expect: The category should be created successfully
    await expect(page.getByRole('heading', { name: 'New category' })).toBeVisible();

    // Enter 'Sports' in the Name field
    await page.getByRole('textbox', { name: 'Name' }).fill('Sports');

    // Click the 'Create Category' button
    await page.getByRole('button', { name: 'Create Category' }).click();

    // expect: The category should be created successfully
    await expect(page.getByText('Category was successfully created.')).toBeVisible();
    await expect(page.getByText('Sports')).toBeVisible();

    // 2. Click the 'Edit this category' link
    const categoryUrl = page.url();
    const categoryId = categoryUrl.split('/').pop();
    await page.goto(`http://localhost:3000/categories/${categoryId}/edit`);

    // expect: The page should display the heading 'Editing category'
    await expect(page.getByRole('heading', { name: 'Editing category' })).toBeVisible();

    // expect: The Name field should contain 'Sports'
    await expect(page.getByRole('textbox', { name: 'Name' })).toHaveValue('Sports');

    // 3. Change the Name to 'Athletics'
    await page.getByRole('textbox', { name: 'Name' }).fill('Athletics');

    // expect: The Name field should contain 'Athletics'
    await expect(page.getByRole('textbox', { name: 'Name' })).toHaveValue('Athletics');

    // 4. Click the 'Update Category' button
    await page.getByRole('button', { name: 'Update Category' }).click();

    // expect: The page should display 'Category was successfully updated.'
    await expect(page.getByText('Category was successfully updated.')).toBeVisible();

    // expect: The page should show the category name 'Athletics'
    await expect(page.getByText('Athletics')).toBeVisible();
  });
});
