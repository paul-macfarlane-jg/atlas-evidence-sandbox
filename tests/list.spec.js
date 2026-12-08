const { test, expect } = require('@playwright/test');
const path = require('path');

const page_url = 'file://' + path.resolve(__dirname, '..', 'index.html');

test('adds an item to the list', async ({ page }) => {
  await page.goto(page_url);
  await page.getByLabel('New item').fill('Milk');
  await page.getByRole('button', { name: 'Add' }).click();
  await expect(page.locator('#list li')).toHaveCount(1);
});
