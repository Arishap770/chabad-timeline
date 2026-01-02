import { test, expect } from '@playwright/test';

test.describe('Chabad Timeline Homepage', () => {
  test('should load the homepage', async ({ page }) => {
    await page.goto('/');
    
    // Check if the page title is correct
    await expect(page).toHaveTitle(/Chabad Timeline/);
  });

  test('should display timeline events', async ({ page }) => {
    await page.goto('/');
    
    // Wait for timeline to load
    await page.waitForLoadState('networkidle');
    
    // Check if timeline panels exist
    const panels = await page.locator('[class*="timeline"]').count();
    expect(panels).toBeGreaterThan(0);
  });

  test('should navigate to calendar page', async ({ page }) => {
    await page.goto('/');
    
    // Open the menu first
    await page.getByRole('button', { name: /menu/i }).click();
    
    // Click on Calendar link
    await page.getByRole('link', { name: 'Calendar' }).click();
    
    // Verify we're on the calendar page
    await expect(page).toHaveURL('/calendar');
  });

  test('should navigate to upcoming events page', async ({ page }) => {
    await page.goto('/');
    
    // Open the menu first
    await page.getByRole('button', { name: /menu/i }).click();
    
    // Click on Upcoming Events link
    await page.getByRole('link', { name: 'Upcoming Events' }).click();
    
    // Verify we're on the upcoming events page
    await expect(page).toHaveURL('/upcoming');
  });

  test('should toggle dark mode', async ({ page }) => {
    await page.goto('/');
    
    // Find and click the dark mode toggle button
    const themeButton = page.locator('button').filter({ hasText: /theme/i }).or(
      page.locator('[aria-label*="theme" i]')
    ).first();
    
    if (await themeButton.count() > 0) {
      await themeButton.click();
      
      // Wait for theme to change
      await page.waitForTimeout(500);
      
      // Check if dark/light class is applied to html element
      const htmlClass = await page.locator('html').getAttribute('class');
      expect(htmlClass).toBeTruthy();
    }
  });
});
