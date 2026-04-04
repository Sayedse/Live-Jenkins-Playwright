import { test } from "@playwright/test";

test.describe("Test Group", () => {
  
test.beforeEach(async ({ page }) => {
  await page.goto("https://the-internet-5chk.onrender.com/javascript_alerts");
});

test("innerText(): retrieves the visible text", async ({ page }) => {

  const headerElement = page.locator("h3");

  const actualText = await headerElement.innerText();

  console.log(actualText);

});

  test("inputValue(): retrieves the input value", async ({ page }) => {

  await page.goto("https://the-internet-5chk.onrender.com/");

  const inputsLink = page.getByText("Inputs");
  await inputsLink.click();

  const inputBox = page.locator("input[type='number']");

  await inputBox.fill("123");

  const actualInput = await inputBox.inputValue();

  console.log(actualInput);

});

  test("getAttribute(): retrieves the attribute value", async ({ page }) => {
    
  await page.goto("https://the-internet-5chk.onrender.com/");

  const abTestingLink = page.locator("text=A/B Testing"); 

  const hrefLink = await abTestingLink.getAttribute("href");

  console.log(hrefLink);

});
});
