import { test, expect } from '@playwright/test';

test('guest can add Audi TT to Garage', async ({ page }) => {
  // Setup: guest login
  await page.goto('/');
  await page.getByRole('button', { name: /guest log in/i }).click();
  await expect(page).toHaveURL(/panel\/garage/);

  // Precondition: a leftover Audi TT must not be mistaken for the new one
  const addedCar = page.getByText('Audi TT', { exact: true });
  await expect(addedCar).toHaveCount(0);

  // Action: add the car
  await page.getByRole('button', { name: 'Add car', exact: true }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByLabel('Brand', { exact: true }).selectOption({ label: 'Audi' });
  await dialog.getByLabel('Model', { exact: true }).selectOption({ label: 'TT' });
  await dialog.getByRole('spinbutton', { name: 'Mileage' }).fill('12000');
  await dialog.getByRole('button', { name: 'Add', exact: true }).click();

  // Result: the car is displayed in Garage
  await expect(page).toHaveURL(/panel\/garage/);
  await expect(addedCar).toBeVisible();
});
