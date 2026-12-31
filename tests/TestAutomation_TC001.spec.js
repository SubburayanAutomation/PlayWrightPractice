/*
1.Launch application - https://testautomationpractice.blogspot.com/p/playwrightpractice.html
2.Verify page URL contains 'playwrightpractice'
3.Verify Page contains 'Automation Testing Practice' header text
4.Verify 'Pagination Web Table' title is present
5.Find a row that contains name as 'Router' and select checkbox.
6.Verify checkbox is checked
*/
import { test, expect } from '@playwright/test';

test('CheckBox verification', async ({ page }) => {
    //1
    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");
    //2
    await expect(page).toHaveURL(/playwrightpractice/);
    //3
    await expect(page.locator("//a[contains(text(),'Automation Testing Practice')]")).toBeVisible();
    //4
    await page.locator("#HTML8 h2").scrollIntoViewIfNeeded();
    await expect(page.locator("#HTML8 h2")).toHaveText("Pagination Web Table");
    const rowsLoc = page.locator("#HTML8 #productTable tbody tr");
    const pagination = page.locator("//ul[@class='pagination']//a");
    const pageCount = await pagination.count();
    for (let i = 0; i < pageCount; i++) {
        const routerLoc = rowsLoc.filter({ hasText: "Router" });
        if ( await routerLoc.count()> 0) {
            await routerLoc.locator("//input[@type='checkbox']").check();
            await expect(routerLoc.locator("//input[@type='checkbox']")).toBeChecked();
            break;
        }
        else {
            await pagination.nth(i).click();
        }
    }
    await page.pause();
})

//added comment line end of this file
