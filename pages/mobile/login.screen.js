export class LoginScreen {
  constructor(driver) {
    this.driver = driver;
  }

  get usernameInput() {
    return this.driver.$(
      'id=com.saucelabs.mydemoapp.android:id/nameET'
    );
  }

  get passwordInput() {
    return this.driver.$(
      'id=com.saucelabs.mydemoapp.android:id/passwordET'
    );
  }

  get loginButton() {
    return this.driver.$(
      '~Tap to login with given credentials'
    );
  }

  async login(username, password) {
    await (await this.usernameInput).setValue(username);

    await (await this.passwordInput).setValue(password);

    await (await this.loginButton).click();
  }
}