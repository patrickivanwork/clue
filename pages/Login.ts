import {Page} from '@playwright/test';

export class Login {
    readonly page: Page;  
    
    readonly username = () => this.page.getByRole('textbox', { name: 'Username' });
    readonly password = () => this.page.getByRole('textbox', { name: 'Password' });
    readonly loginButton = () => this.page.getByRole('button', { name: 'Login' });

    constructor(page: Page){
        this.page = page;
    }

    async goto(){
        await this.page.goto('/');
    }
    async withCredentials(user: string, pass: string){
        await this.username().fill(user);
        await this.password().fill(pass);
        await this.loginButton().click();
    }
}