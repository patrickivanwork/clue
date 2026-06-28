import {Page, expect} from '@playwright/test';

export class ScreenLoaders{
    readonly page: Page;

    readonly spinner = () => this.page.locator('.oxd-loading-spinner');

    constructor(page: Page){
        this.page = page;
    }

    async waitForSpinner(){
        await expect(this.spinner()).not.toBeVisible();
    }
}