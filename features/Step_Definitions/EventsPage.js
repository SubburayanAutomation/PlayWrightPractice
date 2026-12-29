import { When, Then } from "@cucumber/cucumber";
import { expect } from '@playwright/test';

Then('Verify URL contains events', async function () {
    await expect(this.page).toHaveURL(/events/);
});

Then("Events present in the page should be greater than 1", async function () {
    this.allEventsLoc = this.page.getByTestId("event-card");
    await expect(this.allEventsLoc).not.toHaveCount(0);
})

When('I click Book Now for the first event with title {string} and price greater than {int}', async function (eventTitle, eventPrice) {
    for (let i = 0; i < await this.allEventsLoc.count(); i++) {
        const title = await this.allEventsLoc.nth(i).locator("//h3").textContent();
        const price = await this.allEventsLoc.nth(i).locator("//p[contains(@class,'text-lg')]").textContent();
        console.log(price.replace(/[$,]/g, ""));
        if (title.toLowerCase() === eventTitle.toLowerCase() && price.replace(/[$,]/g, "") > eventPrice) {
            await this.allEventsLoc.nth(i).getByRole("link", { name: "Book Now" }).click();
        }
    }
});

Then("Verify URL contains events that followed by numeric number", async function () {
    await expect(this.page).toHaveURL(/\/events\/\d+$/);
});

Then("Verify event title {string}", async function (eventTitle) {
    await expect(this.page.getByText(eventTitle).first()).toBeVisible();
});

When("Set {string} tickets", async function (ticketCount) {
    await this.page.getByRole('button', { name: "+" }).click();
    await expect(this.page.locator("#ticket-count")).toHaveText(ticketCount);
});

When('Fill details with FullName {string},Email {string},MobileNumber {string}', async function (fullName, eMail, mobileNumber) {
    await this.page.locator("#customerName").fill(fullName);
    await this.page.locator("#customer-email").fill(eMail);
    await this.page.locator("#phone").fill(mobileNumber);
    await this.page.getByRole("button", { name: "Confirm Booking" }).click();
    await expect(this.page.getByText("Booking Confirmed!")).toBeVisible();
    await expect(this.page.getByText("Your tickets are reserved.")).toBeVisible();
    const bookingRef = await this.page.locator(".booking-ref").textContent();
    const tickets = await this.page.locator(".p-4 div:nth-child(3) span:nth-child(2)").textContent();
    const price = await this.page.locator(".p-4 div:nth-child(4) span:nth-child(2)").textContent();
    this.bookingDetail = [bookingRef, tickets, price];
});

When("Click Confirm Booking",async function(){
    await this.page.getByRole('button', { name: "View My Bookings" }).click();
})