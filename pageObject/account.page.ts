import { Locator, Page, expect } from "@playwright/test";

export class AccountPage {
    readonly page: Page;
    readonly pageTitle: Locator;
    readonly userName: Locator;
    constructor(page: Page) {
        this.page = page;
        this.pageTitle = page.getByTestId('page-title');
        this.userName = page.getByTestId('nav-menu');
    }
    
    async assertLoggedInUser(expectedUrl: string, expectedPageTitle: string, expectedUserName: string): Promise<void> {
        await expect(this.page).toHaveURL(expectedUrl);
        await expect(this.pageTitle).toHaveText(expectedPageTitle);
        await expect(this.userName).toHaveText(expectedUserName);
    }
    
}