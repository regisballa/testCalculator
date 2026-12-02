import { expect, test } from '@playwright/test';

test('calculator adds two numbers', async ({ page }) => {
	await page.goto('/');

	await page.getByLabel('Zahl 1').fill('2');
	await page.getByLabel('Zahl 2').fill('3');
	await page.getByRole('button', { name: 'calc' }).click();

	await expect(page.getByText('Result: 5')).toBeVisible();
});
