// spec: Micropost CRUD Tests
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Micropost CRUD Tests', () => {
  test('should edit an existing micropost', async ({ page }) => {
    // 1. Create a category 'Updates' and a micropost with content 'Original content'
    await page.goto('http://localhost:3000/categories/new');
    await page.getByRole('textbox', { name: 'Name' }).fill('Updates');
    await page.getByRole('button', { name: 'Create Category' }).click();
    
    // Verify the category should be created successfully
    await expect(page.getByText('Category was successfully created.')).toBeVisible();

    // Navigate to create a new micropost
    await page.goto('http://localhost:3000/microposts/new');
    
    // Enter 'Original content' in the Content field
    await page.getByRole('textbox', { name: 'Content' }).fill('Original content');
    
    // Select 'Temp' category from the dropdown
    await page.getByLabel('Category').selectOption(['Temp']);
    
    // Click the Create Micropost button to create the micropost
    await page.getByRole('button', { name: 'Create Micropost' }).click();
    
    // Verify the micropost should be created successfully
    await expect(page.getByText('Micropost was successfully created.')).toBeVisible();
    await expect(page.getByText('Original content')).toBeVisible();

    // 2. Click the 'Edit this micropost' link
    await page.getByRole('link', { name: 'Edit this micropost' }).click();
    
    // Verify the page should display the heading 'Editing micropost'
    await expect(page.getByRole('heading', { name: 'Editing micropost' })).toBeVisible();
    
    // Verify the Content field should contain 'Original content'
    await expect(page.getByRole('textbox', { name: 'Content' })).toHaveValue('Original content');

    // 3. Change the Content to 'Updated content'
    await page.getByRole('textbox', { name: 'Content' }).fill('Updated content');
    
    // Verify the Content field should contain 'Updated content'
    await expect(page.getByRole('textbox', { name: 'Content' })).toHaveValue('Updated content');

    // 4. Click the 'Update Micropost' button
    await page.getByRole('button', { name: 'Update Micropost' }).click();
    
    // Verify the page should display 'Micropost was successfully updated.'
    await expect(page.getByText('Micropost was successfully updated.')).toBeVisible();
    
    // Verify the page should show the content 'Updated content'
    await expect(page.getByText('Updated content')).toBeVisible();
  });
});
