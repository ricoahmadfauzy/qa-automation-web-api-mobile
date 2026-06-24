export class MenuScreen {
  constructor(driver) {
    this.driver = driver;

    this.menuButton =
      driver.$('~View menu');

    this.loginMenu =
      driver.$('~Login Menu Item');

    this.logoutMenu =
      driver.$('~Logout Menu Item');

      this.catalogMenu =
      driver.$('android=new UiSelector().text("Catalog")');

    this.title =
      driver.$(
        'android=new UiSelector().resourceId("com.saucelabs.mydemoapp.android:id/mTvTitle")'
      );
  }

  async assertTitleVisible() {
    await this.title.waitForDisplayed();
  }

  async openMenu() {
    await this.menuButton.click();
  }

  async openCatalog() {
    await this.catalogMenu.click();
  }

  async clickLogin() {
    await this.loginMenu.click();
  }

  async assertLogoutVisible() {
    await this.logoutMenu.waitForDisplayed();
  }
}