import { page } from 'vitest/browser';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import Calculator from './Calculator.svelte';

describe('Calculator.svelte', () => {
	it('shows the result after click on calc', async () => {
		render(Calculator);

		await page.getByLabelText('Zahl 1').fill('2');
		await page.getByLabelText('Zahl 2').fill('3');
		await page.getByRole('button', { name: 'calc' }).click();

		await expect.element(page.getByText('Result: 5')).toBeInTheDocument();
	});
});
