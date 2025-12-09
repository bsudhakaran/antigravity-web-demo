import { Page, Locator, expect } from '@playwright/test';

export class DashboardPage {
    readonly page: Page;
    readonly addItemButton: Locator;
    readonly logoutButton: Locator;
    readonly modal: Locator;
    readonly nameInput: Locator;
    readonly descriptionInput: Locator;
    readonly dateInput: Locator;
    readonly saveButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.addItemButton = page.getByRole('button', { name: 'Add Item' });
        this.logoutButton = page.getByRole('button', { name: 'Logout' });
        this.modal = page.locator('.fixed.inset-0');
        this.nameInput = page.getByLabel('Name');
        this.descriptionInput = page.getByLabel('Description');
        this.dateInput = page.getByLabel('Date');
        this.saveButton = page.getByRole('button', { name: 'Save' });
    }

    async goto() {
        await this.page.goto('http://localhost:3000/dashboard');
    }

    async addItem(name: string, description: string, date: string) {
        await this.addItemButton.click();
        await this.nameInput.fill(name);
        await this.descriptionInput.fill(description);
        await this.dateInput.fill(date);
        await this.saveButton.click();
    }

    async logout() {
        await this.logoutButton.click();
    }
}
