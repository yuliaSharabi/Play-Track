import { test, expect } from '@playwright/test';

test.describe('Practice Software Testing Site', () => {
    test('should load the website', async ({ page }) => {
        await page.goto('/');
        await expect(page).toHaveTitle(/Practice Software Testing/);
    });

    test('should search for "Thor Hammer" and count results', async ({ page }) => {
        await page.goto('/');
        await page.getByRole('textbox', { name: /search/i }).fill('Hammer');
        await page.getByRole('button', { name: /search/i }).click();
        const results = await page.locator('.product-list .product-item').count();
        console.log(`Number of results: ${results}`);
        expect(results).toBeGreaterThan(0);
    });
});
