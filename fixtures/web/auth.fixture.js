import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../../pages/web/login.page.js';
import { config } from '../../utils/config.js';

export const test = base.extend({
  authenticatedPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await loginPage.login(
      config.web.username,
      config.web.password
    );

    await loginPage.assertLoggedIn();

    await use(page);
  },
});

export { expect };