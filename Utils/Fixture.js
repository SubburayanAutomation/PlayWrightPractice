import { test as base } from '@playwright/test';
import { expect } from '@playwright/test';

export const testFixture = base.extend({
    LoginApp: async ({ page }, use) => {
        await page.goto("https://eventhub.rahulshettyacademy.com/");
        await page.getByPlaceholder('you@email.com').fill("Boopalan@gmail.com");
        await page.locator("#password").fill("Boopalan@231996");
        await page.getByRole("button", { name: "Sign In" }).click();
        await expect(page).toHaveURL(/eventhub/);
        await expect(page.getByText("Browse Events →")).toBeVisible();
        await page.context().storageState({ path: "StorageState.json" });
        await use(page);
        await page.getByTestId("logout-btn").click();
        await expect(page).toHaveURL(/login/);
    }
})
