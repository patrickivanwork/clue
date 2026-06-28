import { Page, expect } from '@playwright/test';
import { SideMenu } from '../components/sideMenu';
import { ScreenLoaders } from '../components/screenLoaders';
import { clickAndWaitForApiResponse } from '../utils/helperMethods'; 

export class Leave {
    readonly page: Page;
    readonly sideMenu: SideMenu;
    readonly screenLoaders: ScreenLoaders

    readonly leaveHeading = () => this.page.getByRole('heading', { name: 'Leave', exact: true });
    readonly leaveListLink = () => this.page.getByRole('link', {name : 'Leave List'});
    readonly leaveListLinkContainer = () => this.page.locator('li').filter({has: this.leaveListLink()});
    readonly calendars = () => this.page.getByRole('textbox', { name: 'yyyy-dd-mm' });
    readonly fromDate = () =>   this.calendars().nth(0);
    readonly toDate = () =>   this.calendars().nth(1);
    readonly searchButton = () => this.page.getByRole('button', {name: 'Search'});
    readonly tableResults = () => this.page.getByRole('table');

    constructor (page: Page) {
        this.page = page;
        this.sideMenu = new SideMenu(page);
        this.screenLoaders = new ScreenLoaders(page);
    }

    async goto(){

        await clickAndWaitForApiResponse(
            this.page, 
            () => this.sideMenu.openMenuItem('Leave'),
            'leave-periods' 
        );

        await expect(this.leaveHeading()).toBeVisible();
        await expect(this.leaveListLinkContainer()).toHaveClass(/--visited/);
    }

    async viewScheduledLeaveInInterval(from: string, to: string){
        await this.fromDate().fill(from);
        await this.toDate().fill(to);
    }

    async verifyCorrectResponse(){

        await clickAndWaitForApiResponse(
            this.page, 
            () => this.searchButton().click() ,
            'leave-requests' 
        );

        await this.screenLoaders.waitForSpinner();
        await expect(this.tableResults()).toBeVisible();
    }
};