import { Given } from "@cucumber/cucumber";

Given("Log into the application",async function (){
    await this.page.goto("https://eventhub.rahulshettyacademy.com/");
    await this.page.getByPlaceholder('you@email.com').fill("Boopalan@gmail.com");
    await this.page.locator("#password").fill("Boopalan@231996");
    await this.page.getByRole("button", { name: "Sign In" }).click();
})