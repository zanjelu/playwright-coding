import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.wikipedia.org/');
  await page.getByRole('searchbox', { name: 'Search Wikipedia' }).click();
  await page.getByRole('searchbox', { name: 'Search Wikipedia' }).fill('quality assurance');
  await page.getByRole('button', { name: 'Search' }).first().click();

  const headingText = await page.locator('#firstHeading').innerText();
  expect(headingText).toContain('Quality assurance');

});