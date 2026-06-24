import { test } from '../../fixtures/web/auth.fixture.js';
import { ProductsPage } from '../../pages/web/products.page.js';
import { LoginPage } from '../../pages/web/login.page.js';
import { config } from '../../utils/config.js';


test.describe('Login Feature', () => {
test('user fill valid login', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await loginPage.login(config.web.username, config.web.password);

    await loginPage.assertLoggedIn();
});

test('user fill invalid username and password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await loginPage.login('qwert', '123');

    await loginPage.assertLoginNotMatch();
});

test('user fill valid username and invalid password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await loginPage.login(config.web.username, '123');

    await loginPage.assertLoginNotMatch();
});

test('user fill invalid username and valid password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await loginPage.login('qwerty', config.web.password);

    await loginPage.assertLoginNotMatch();
});

test('user fill empty username and valid password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await loginPage.login('', config.web.password);

    await loginPage.assertLoginBlankUsername();
});

test('user fill valid username and empty password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await loginPage.login(config.web.username, '');

    await loginPage.assertLoginBlankPassword();
});

test('user fill blank username and password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await loginPage.login('', '');

    await loginPage.assertLoginBlankUsername();
});

test('user fill locked username and password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await loginPage.login('locked_out_user', config.web.password);

    await loginPage.assertLoginLocked();
});

});

test.describe('Logout Feature', () => {
    test('user can logout', async ({ authenticatedPage }) => {
    const productsPage = new ProductsPage(authenticatedPage);

    await productsPage.logout();

    await productsPage.assertLoggedOut();
});

});