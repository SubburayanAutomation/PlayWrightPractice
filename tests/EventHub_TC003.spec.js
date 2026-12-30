/*
1.Login to application with URL-("https://eventhub.rahulshettyacademy.com/").
2.Store the storageState in a file called "storageState.json" after login.
3.Login to application with URL-("https://eventhub.rahulshettyacademy.com/") 
using storageState.json file.
4.Go to Events page and verify atleast 1 event is present in the page.
5.Logout from the application and verify URL contains "login".
*/
import { expect } from '@playwright/test';
import { testFixture } from '../Utils/Fixture.js'

testFixture("TestCase-003:Verify Login with StorageState and Logout", async ({ LoginApp, browser }) => {

    //3
    const context = await browser.newContext({storageState:"StorageState.json"});
    const page = await context.newPage();
    await page.goto("https://eventhub.rahulshettyacademy.com/");
    await expect(page).toHaveURL(/eventhub/);
    await expect(page.getByText("Browse Events →")).toBeVisible();
    //4
    await page.getByRole('link', { name: "Browse Events →" }).click();
    await expect(page).toHaveURL(/events/);
    const allEventsLoc = page.getByTestId("event-card");
    await expect(allEventsLoc).not.toHaveCount(0);
    //5
    await page.getByTestId("logout-btn").click();
    await expect(page).toHaveURL(/login/);
})