import { test, expect } from '@playwright/test';

test('Verify Client Work page visibility', async ({ page }) => {
  // Navigate to the EPAM website
  await page.goto('https://www.epam.com/');

  // Select "Services" from the header menu
  await page.locator('header').getByRole('link', { name: 'Services' }).click();

  // Click the "Explore Our Client Work" link
  await page.getByRole('link', { name: 'Explore Our Client Work' }).click();

  // Verify that the "Client Work" text is visible on the page
  await expect(page.locator('text=Client Work')).toBeVisible();
});