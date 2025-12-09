import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';

test.describe('Authentication', () => {
    let loginPage: LoginPage;
    let dashboardPage: DashboardPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        dashboardPage = new DashboardPage(page);
        await loginPage.goto();
    });

    test('should register and login successfully', async ({ page }) => {
        const uniqueUser = `user_${Date.now()}`;
        await loginPage.register(uniqueUser, 'password123');

        await expect(page).toHaveURL(/.*dashboard/);
        await expect(page.getByText('Dashboard')).toBeVisible();
    });

    test('should fail with invalid credentials', async ({ page }) => {
        await loginPage.login('invaliduser', 'wrongpassword');
        await expect(loginPage.errorMessage).toBeVisible();
        await expect(loginPage.errorMessage).toHaveText('Invalid credentials');
    });
});
