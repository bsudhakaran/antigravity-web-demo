import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';

test.describe('Dashboard', () => {
    let loginPage: LoginPage;
    let dashboardPage: DashboardPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        dashboardPage = new DashboardPage(page);
        await loginPage.goto();

        // Login first
        const uniqueUser = `user_${Date.now()}`;
        await loginPage.register(uniqueUser, 'password123');
    });

    test('should add and delete an item', async ({ page }) => {
        const itemName = `Item ${Date.now()}`;
        await dashboardPage.addItem(itemName, 'Test Description', '2023-12-01');

        await expect(page.getByText(itemName)).toBeVisible();

        // Handle confirm dialog
        page.on('dialog', dialog => dialog.accept());

        await page.getByRole('button', { name: 'Delete' }).first().click();
        await expect(page.getByText(itemName)).not.toBeVisible();
    });
});
