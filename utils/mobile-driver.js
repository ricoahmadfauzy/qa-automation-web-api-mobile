import { remote } from 'webdriverio';

export async function createDriver() {
  return await remote({
    hostname: '127.0.0.1',
    port: 4723,
    path: '/',
    capabilities: {
      platformName: 'Android',

      'appium:automationName': 'UiAutomator2',

      'appium:deviceName': 'Android Emulator',

      'appium:appPackage': 'com.saucelabs.mydemoapp.android',

      'appium:noReset': true,

      'appium:autoGrantPermissions': true,
    },
  });
}