import { defineConfig } from 'cypress';
import dotenv from 'dotenv';
import { allureCypress } from 'allure-cypress/reporter';

dotenv.config();

export default defineConfig({
  e2e: {
    baseUrl: process.env.BASE_URL ?? process.env.CYPRESS_BASE_URL ?? 'https://www.saucedemo.com',
    viewportWidth: 1280,
    viewportHeight: 720,
    retries: {
      runMode: 2,
      openMode: 0,
    },
    video: false,
    screenshotOnRunFailure: true,
    env: {
      TEST_USER_EMAIL: process.env.TEST_USER_EMAIL ?? 'standard_user',
      TEST_USER_PASSWORD: process.env.TEST_USER_PASSWORD ?? 'secret_sauce',
      LOCKED_OUT_USER: process.env.LOCKED_OUT_USER ?? 'locked_out_user',
    },
    setupNodeEvents(on, config) {
      allureCypress(on, config, {
        resultsDir: 'allure-results',
      });
      return config;
    },
  },
});
