//Module 12 - Test 6

import { test } from "../fixtures";
import { expect } from "@playwright/test";
import { authFile } from '../config/auth';

test.use({ storageState: authFile });



test(`Verify user can filter products by Sander`, { tag: '@regression' }, async ({ allPages }) => {
  await allPages.homePage.openHomePage();

  await test.step('Select Sander in the category list', async () => {
    await allPages.homePage.clickOnCategoryCheckbox('Sander');
  });

  await test.step('Verify the displayed products contain Sander in their names', async () => {
    const filteredProducts = await allPages.homePage.getListOfAllProductNames();
    for (const product of filteredProducts) {
      expect(product).toContain('Sander');
    }
  });
});




