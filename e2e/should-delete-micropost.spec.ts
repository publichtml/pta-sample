// spec: specs/plan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Micropost CRUD Tests', () => {
  test('should delete a micropost', async ({ page }) => {
    // 1. Create a category 'Temp' and a micropost with content 'To be deleted'
    await page.goto('http://localhost:3000/categories/new');
    await page.getByRole('textbox', { name: 'Name' }).fill('Temp');
    await page.getByRole('button', { name: 'Create Category' }).click();
    
    // Verify the category 'Temp' should be created successfully
    await expect(page.getByText('Category was successfully created.')).toBeVisible();
    
    // Navigate to create a new micropost
    await page.goto('http://localhost:3000/microposts/new');
    
    // Enter 'To be deleted' as the micropost content
    await page.getByRole('textbox', { name: 'Content' }).fill('To be deleted');
    
    // Select 'Temp' from the Category dropdown
    await page.getByLabel('Category').selectOption(['Temp']);
    
    // Click the Create Micropost button to create the micropost
    await page.getByRole('button', { name: 'Create Micropost' }).click();
    
    // Verify the micropost should be created successfully
    await expect(page.getByText('Micropost was successfully created.')).toBeVisible();
    await expect(page.getByText('To be deleted')).toBeVisible();

    // 2. Click the 'Destroy this micropost' button and confirm
    await page.getByRole('button', { name: 'Destroy this micropost' }).click();
    
    // Verify the page should display 'Micropost was successfully destroyed.'
    await expect(page.getByText('Micropost was successfully destroyed.')).toBeVisible();
    
    // Verify the page should be redirected to the microposts list
    await expect(page).toHaveURL('http://localhost:3000/microposts');
  });
});
