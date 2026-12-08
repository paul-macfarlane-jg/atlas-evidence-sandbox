const { test, expect } = require('@playwright/test');
const path = require('path');

const page_url = 'file://' + path.resolve(__dirname, '..', 'index.html');

test('adds an item to the list', async ({ page }) => {
  await page.goto(page_url);
  await page.getByLabel('New item').fill('Milk');
  await page.getByRole('button', { name: 'Add' }).click();
  await expect(page.locator('#list li')).toHaveCount(1);
});

test('clear completed removes only checked items', async ({ page }) => {
  await page.goto(page_url);
  for (const item of ['Milk', 'Eggs', 'Bread']) {
    await page.getByLabel('New item').fill(item);
    await page.getByRole('button', { name: 'Add' }).click();
  }
  await page.locator('#list li', { hasText: 'Eggs' }).getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Clear completed' }).click();
  await expect(page.locator('#list li')).toHaveText(['Milk', 'Bread']);
});
