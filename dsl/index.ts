import { test as base } from '@playwright/test';
import { PlaywrightSauceDemo } from './playwright-saucedemo';
import type { SauceDemo } from './saucedemo';

export * from './saucedemo';

export const test = base.extend<{ boutique: SauceDemo }>({
  boutique: async ({ page }, use) => {
    await use(new PlaywrightSauceDemo(page));
  },
});

const etape = (motCle: string) => (description: string, corps: () => Promise<unknown>) =>
  test.step(`${motCle} ${description}`, async () => {
    await corps();
  });

export const Given = etape('GIVEN');
export const When = etape('WHEN');
export const Then = etape('THEN');
export const And = etape('AND');
