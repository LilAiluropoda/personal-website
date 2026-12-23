import { expect, test } from '@playwright/test';

test('index page renders homepage', async ({ page }) => {
	await page.goto('/');
	await expect(page).toHaveTitle("Steve's Homepage");
	await expect(page.getByText('Personal Website')).toBeVisible();
	await expect(page.locator('#signature')).toBeVisible();
});
