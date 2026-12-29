import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

Then('Verify URL contains bookings', async function () {
    await expect(this.page).toHaveURL(/bookings$/);
});

Then('Verify My Bookings text is present in the page', async function () {
    await expect(this.page.locator("h1")).toBeVisible();
});

When('Capture and compare first booking details with already stored booking details', async function () {
    const allBookingsLoc = this.page.getByTestId("booking-card").filter({ hasText: this.bookingDetail[0] });
    await expect(allBookingsLoc.locator(".gap-y-1 span:nth-child(2)")).toContainText(this.bookingDetail[1]);
    const priceMyBookings = await allBookingsLoc.locator(".shrink-0 p:nth-child(1)").textContent();
    expect(priceMyBookings.replace(/[$,]/g, "")).toContain(this.bookingDetail[2].replace(/[$,]/g, ""));
});