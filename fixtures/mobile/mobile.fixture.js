import { test as base } from '@playwright/test';
import { createDriver } from '../../utils/mobile-driver.js';

export const test = base.extend({
  driver: async ({}, use) => {
    const driver = await createDriver();

    try {
      await use(driver);
    } finally {
      try {
        await driver.deleteSession();
      } catch (error) {
        console.log(
          'Session already closed'
        );
      }
    }
  },
});