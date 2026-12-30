/*
1.Log into the application with URL-("https://eventhub.rahulshettyacademy.com/").
2.Verify URL includes "eventhub". Verify "Browse Events →" is visible.
3.Click "Browse Events →".
4.Verify URL contains "events" and events present in the page should be greater than 1.
5.Click Book Now for the first event which price is greater than 500 and 
event Title should be "Hollywood Monsoon Night — Los Angeles".
6.Verify URL contains events that followed by numeric number. Verify event title.
7.Set 2 tickets Fill Mandatory details and click confirm Booking.
8.Capture and store bookingRef,tickets,price in an array.
9.Click ViewMyBookings.
10.Verify URL contains bookings.Verify My Bookings text is present in the page.
11.Capture and compare first booking details with already stored booking details.
*/
import { test, expect } from '@playwright/test';

test("Book event and verify it in My Bookings Page", async ({ browser }) => {
    //1
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://eventhub.rahulshettyacademy.com/");
    await page.getByPlaceholder('you@email.com').fill("mvsrayan1@gmail.com");
    await page.locator("#password").fill("Boopalan@231996");
    await page.getByRole("button", { name: "Sign In" }).click();
    //2
    await expect(page).toHaveURL(/eventhub/);
    await expect(page.getByText("Browse Events →")).toBeVisible();
    //3
    await page.getByRole('link', { name: "Browse Events →" }).click();
    //4
    await expect(page).toHaveURL(/events/);
    const allEventsLoc = page.getByTestId("event-card");
    await expect(allEventsLoc).not.toHaveCount(0);
    //5
    const eventTitle = "Hollywood Monsoon Night — Los Angeles";
    const eventPrice = 500;
    for (let i = 0; i < await allEventsLoc.count(); i++) {
        const title = await allEventsLoc.nth(i).locator("//h3").textContent();
        const price = await allEventsLoc.nth(i).locator("//p[contains(@class,'text-lg')]").textContent();
        console.log(price.replace(/[$,]/g, ""));
        if (title.toLowerCase() === eventTitle.toLowerCase() && price.replace(/[$,]/g, "") > eventPrice) {
            await allEventsLoc.nth(i).getByRole("link", { name: "Book Now" }).click();
            break;
        }
    }
    //6
    await expect(page).toHaveURL(/\/events\/\d+$/);
    await expect(page.getByText(eventTitle).first()).toBeVisible();
    //7
    await page.getByRole('button', { name: "+" }).click();
    await expect(page.locator("#ticket-count")).toHaveText("2");
    await page.locator("#customerName").fill("SubburayanVelusamy");
    await page.locator("#customer-email").fill("Boopalan@gmail.com");
    await page.locator("#phone").fill("8072129977");
    await page.getByRole("button", { name: "Confirm Booking" }).click();
    await expect(page.getByText("Booking Confirmed!")).toBeVisible();
    await expect(page.getByText("Your tickets are reserved.")).toBeVisible();
    //8
    const bookingRef = await page.locator(".booking-ref").textContent();
    const tickets = await page.locator(".p-4 div:nth-child(3) span:nth-child(2)").textContent();
    const price = await page.locator(".p-4 div:nth-child(4) span:nth-child(2)").textContent();
    const bookingDetail = [bookingRef, tickets, price];
    console.log(bookingDetail);
    //9
    await page.getByRole('button', { name: "View My Bookings" }).click();
    //10
    await expect(page).toHaveURL(/bookings$/);
    await expect(page.locator("h1")).toBeVisible();
    //11
    const allBookingsLoc = page.getByTestId("booking-card").filter({ hasText: bookingDetail[0] });
    await expect(allBookingsLoc.locator("h3")).toContainText(eventTitle);
    await expect(allBookingsLoc.locator(".gap-y-1 span:nth-child(2)")).toContainText(bookingDetail[1]);
    const priceMyBookings = await allBookingsLoc.locator(".shrink-0 p:nth-child(1)").textContent();
    expect(priceMyBookings.replace(/[$,]/g, "")).toContain(bookingDetail[2].replace(/[$,]/g, ""));
    await page.pause();
})