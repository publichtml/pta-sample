import { test, expect } from '@playwright/test';

test.describe('Home Page', () => {
  test('should load the home page', async ({ page }) => {
    await page.goto('/');

    // Wait for the page to load
    await expect(page).toHaveURL('/');

    // Check that the page has loaded successfully
    await expect(page.locator('body')).toBeVisible();
  });
});

test.describe('Microposts', () => {
  test('should navigate to microposts index', async ({ page }) => {
    await page.goto('/microposts');

    // Check the URL
    await expect(page).toHaveURL('/microposts');
  });

  test('should navigate to new micropost page', async ({ page }) => {
    await page.goto('/microposts/new');

    // Check the URL
    await expect(page).toHaveURL('/microposts/new');

    // Check for form elements (common in Rails new pages)
    await expect(page.locator('form')).toBeVisible();
  });
});

test.describe('Categories', () => {
  test('should navigate to categories index', async ({ page }) => {
    await page.goto('/categories');

    // Check the URL
    await expect(page).toHaveURL('/categories');
  });

  test('should navigate to new category page', async ({ page }) => {
    await page.goto('/categories/new');

    // Check the URL
    await expect(page).toHaveURL('/categories/new');

    // Check for form elements
    await expect(page.locator('form')).toBeVisible();
  });
});
