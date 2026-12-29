import { When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";

Then("Verify URL includes eventhub", async function () {
    await expect(this.page).toHaveURL(/eventhub/);
})
Then("Verify Browse Events → is visible", async function () {
    await expect(this.page.getByText("Browse Events →")).toBeVisible();
})

When('Click Browse Events', async function () {
    await this.page.getByRole('link', { name: "Browse Events →" }).click();
});