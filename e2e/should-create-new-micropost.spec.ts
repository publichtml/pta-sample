// spec: specs/plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Micropost CRUD Tests', () => {
  test('should create a new micropost with category', async ({ page }) => {
    // 1. Navigate to http://localhost:3000/categories/new and create a category named 'News'
    await page.goto('http://localhost:3000/categories/new');
    await page.getByRole('textbox', { name: 'Name' }).fill('News');
    await page.getByRole('button', { name: 'Create Category' }).click();
    
    // Verify the category 'News' should be created successfully
    await expect(page.getByText('Category was successfully created.')).toBeVisible();
    await expect(page.getByText('News')).toBeVisible();

    // 2. Navigate to http://localhost:3000/microposts/new
    await page.goto('http://localhost:3000/microposts/new');
    
    // Verify the page should display the heading 'New micropost'
    await expect(page.getByRole('heading', { name: 'New micropost' })).toBeVisible();
    
    // Verify the page should show a textbox for 'Content'
    await expect(page.getByRole('textbox', { name: 'Content' })).toBeVisible();
    
    // Verify the page should show a combobox for 'Category'
    const categoryCombobox = page.getByLabel('Category');
    await expect(categoryCombobox).toBeVisible();
    
    // Verify the Category dropdown should include 'News'
    const newsOption = page.getByLabel('Category').locator('option:has-text("News")').first();
    await expect(newsOption).toBeAttached();
    
    // Verify the page should show a 'Create Micropost' button
    await expect(page.getByRole('button', { name: 'Create Micropost' })).toBeVisible();

    // 3. Enter 'This is my first post' in the Content field
    await page.getByRole('textbox', { name: 'Content' }).fill('This is my first post');
    
    // Verify the Content field should contain 'This is my first post'
    await expect(page.getByRole('textbox', { name: 'Content' })).toHaveValue('This is my first post');

    // 4. Select 'News' from the Category dropdown
    await page.getByLabel('Category').selectOption({ label: 'News' });

    // Verify the Category should be set to 'News' (check the selected option text)
    const selectedOption = page.getByLabel('Category').locator('option:checked');
    await expect(selectedOption).toHaveText('News');

    // 5. Click the 'Create Micropost' button
    await page.getByRole('button', { name: 'Create Micropost' }).click();
    
    // Verify the page should display 'Micropost was successfully created.'
    await expect(page.getByText('Micropost was successfully created.')).toBeVisible();
    
    // Verify the page should show the content 'This is my first post'
    await expect(page.getByText('This is my first post')).toBeVisible();
    
    // Verify the page should show the category 'News'
    const categorySection = page.locator('div:has(strong:has-text("Category:"))').first();
    await expect(categorySection).toContainText('News');
  });
});
