/*
1.API-Login to the application and book an event though API-Capture and store return response.
2.UI-Login to the application.
3.Verify URL includes "eventhub". Verify "Browse Events →" is visible.
4.Click My Bookings.
5.Verify booked event through API is present or not.
*/
import { test, expect } from '@playwright/test';
import {APIUtils} from '../Utils/APIUtils.js';

test("API Testing-BookEvent and Verify", async ({ page,request }) => {
    //1-API-Login and Book an Event
    const aPIUtils= new APIUtils();
    const bookDetailsAPI=await aPIUtils.bookEvent({request});
    console.log(bookDetailsAPI);
    //2-UI
    await page.goto("https://eventhub.rahulshettyacademy.com/");
    await page.getByPlaceholder('you@email.com').fill("Boopalan@gmail.com");
    await page.locator("#password").fill("Boopalan@231996");
    await page.getByRole("button", { name: "Sign In" }).click();
    //3
    await expect(page).toHaveURL(/eventhub/);
    await expect(page.getByText("Browse Events →")).toBeVisible();
    //4
    await page.getByTestId("nav-bookings").click();
    await page.waitForURL(/bookings/);
    //5
    const bookRefLoc = page.getByTestId("booking-card").filter({ hasText: bookDetailsAPI[0] });
    await expect(bookRefLoc.locator("h3")).toContainText(bookDetailsAPI[3]);
    await expect(bookRefLoc.locator(".gap-y-1 span:nth-child(2)")).toContainText(String(bookDetailsAPI[1]));
    const priceMyBookings = await bookRefLoc.locator(".shrink-0 p:nth-child(1)").textContent();
    expect(priceMyBookings.replace(/[$,]/g, "")).toContain(bookDetailsAPI[2].replace(/[$,]/g, ""));
})

