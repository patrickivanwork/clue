import { test as base, Page } from '@playwright/test';
import { Login } from '../pages/Login';
import credentials from '../data/credentials.json';

type AuthFixture = {
  page: Page;
};

export const test = base.extend<AuthFixture>({
  page: async ({ page }, use) => {
    const login = new Login(page);

    await login.goto();
    await login.withCredentials(
      credentials.admin.username,
      credentials.admin.password
    );

    await use(page);
  },
});

export { expect } from '@playwright/test';