import { Locator, Page } from "@playwright/test";

export class HomePage {
    readonly page: Page;
    readonly searchField: Locator;
    readonly searchButton: Locator;
    constructor(page: Page) {
        this.page = page;
        this.searchField = page.getByTestId('search-query');
        this.searchButton = page.getByTestId('search-submit');
    }

    async open(): Promise<void> {
        await this.page.goto('');
    }

    async performProductSearch(productName: string): Promise<void> {
        await this.searchField.fill(productName);
        await this.searchButton.click();
    }

    async openProduct(productName: string): Promise<void> {
        await this.page.getByAltText(productName, { exact: true }).click();
    }
}