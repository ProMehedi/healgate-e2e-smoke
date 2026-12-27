import { test } from '@playwright/test';

test('renamed button is detected as UI_DRIFT when diff proves it', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Submit' }).click({ timeout: 1500 });
});
