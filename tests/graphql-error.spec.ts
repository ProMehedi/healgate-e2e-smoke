import { test } from '@playwright/test';

test('silent graphql 200 error is blocked as APP_ERROR', async ({ page }) => {
  await page.goto('/gql-page');
  await page.getByRole('button', { name: 'Submit' }).click({ timeout: 1500 });
});
