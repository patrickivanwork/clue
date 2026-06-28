import {Page} from '@playwright/test';

type MenuItem =
  | 'Admin'
  | 'PIM'
  | 'Leave'
  | 'Time'
  | 'Recruitment'
  | 'My Info'
  | 'Performance'
  | 'Dashboard'
  | 'Directory'
  | 'Maintenance'
  | 'Claim'
  | 'Buzz';

export class SideMenu{
    readonly page: Page;

    readonly searchBar = () => this.page.getByRole('textbox', { name: 'Search' });
    readonly item = (item: MenuItem) => this.page.getByRole('link', { name: item });
    readonly sezeChanger = () => this.page.getByRole('navigation', { name: 'Sidepanel' }).getByRole('button')

    constructor(page: Page){
        this.page = page;
    }

    openMenuItem(item: MenuItem) {
        return this.item(item).click();
    }

};
