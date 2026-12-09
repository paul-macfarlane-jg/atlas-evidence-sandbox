const { test, expect } = require('@playwright/test');
const path = require('path');

const page_url = 'file://' + path.resolve(__dirname, '..', 'index.html');

test('adds an item to the list', async ({ page }) => {
  await page.goto(page_url);
  await page.getByLabel('New item').fill('Milk');
  await page.getByRole('button', { name: 'Add' }).click();
  await expect(page.locator('#list li')).toHaveCount(1);
});

async function addItem(page, text) {
  await page.getByLabel('New item').fill(text);
  await page.getByRole('button', { name: 'Add' }).click();
}

test('empty list shows 0 items left', async ({ page }) => {
  await page.goto(page_url);
  await expect(page.locator('#remaining')).toHaveText('0 items left');
  // Prove the computed count reaches zero, not just the initial render.
  await addItem(page, 'Milk');
  await page.locator('#list li input[type=checkbox]').first().check();
  await expect(page.locator('#remaining')).toHaveText('0 items left');
});

test('adding an item increases the remaining count by one', async ({ page }) => {
  await page.goto(page_url);
  await addItem(page, 'Milk');
  await addItem(page, 'Eggs');
  await expect(page.locator('#remaining')).toHaveText('2 items left');
  await addItem(page, 'Bread');
  await expect(page.locator('#remaining')).toHaveText('3 items left');
});

test('checking an item decreases the count and unchecking increases it again', async ({ page }) => {
  await page.goto(page_url);
  await addItem(page, 'Milk');
  await addItem(page, 'Eggs');
  await page.locator('#list li input[type=checkbox]').first().check();
  await expect(page.locator('#remaining')).toHaveText('1 item left');
  await page.locator('#list li input[type=checkbox]').first().uncheck();
  await expect(page.locator('#remaining')).toHaveText('2 items left');
});

test('uses singular wording when exactly one item is left', async ({ page }) => {
  await page.goto(page_url);
  await addItem(page, 'Milk');
  await expect(page.locator('#remaining')).toHaveText('1 item left');
});

test('remaining counter is a polite live region', async ({ page }) => {
  await page.goto(page_url);
  await expect(page.locator('#remaining')).toHaveAttribute('aria-live', 'polite');
});
