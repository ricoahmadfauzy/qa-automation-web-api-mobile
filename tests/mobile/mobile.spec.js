import { expect } from '@playwright/test';
import { test } from '../../fixtures/mobile/mobile.fixture.js';

import { MenuScreen } from '../../pages/mobile/menu.screen.js';
import { LoginScreen } from '../../pages/mobile/login.screen.js';
import { ProductScreen } from '../../pages/mobile/product.screen.js';

import { config } from '../../utils/config.js';

import {
  mobileProducts,
} from '../../test-data/mobile-product-data.js';

test.setTimeout(120000);

test(
  'user can login and find hidden product',
  async ({ driver }) => {
    const menuScreen =
      new MenuScreen(driver);

    const loginScreen =
      new LoginScreen(driver);

    const productScreen =
      new ProductScreen(driver);

    // Assert Products Page loaded
    await menuScreen.assertTitleVisible();

    // Open Menu
    await menuScreen.openMenu();

    // Navigate to Login
    await menuScreen.clickLogin();

    // Login
    await loginScreen.login(
      config.mobile.username,
      config.mobile.password
    );

    // Verify Login Success
    await menuScreen.openMenu();

    await menuScreen.assertLogoutVisible();

    // Close Menu
    await menuScreen.openCatalog();

    // Swipe until hidden product found
    const found =
      await productScreen.findProduct(
        mobileProducts.hiddenProduct
      );

    expect(found).toBeTruthy();
  }
);