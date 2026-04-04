import { test } from "@playwright/test";

test.describe("Test Group", () => {

  // create beforeEach to navigate to https://practice.cydeo.com/
  test.beforeEach(async ({ page }) => {
    await page.goto("https://the-internet-5chk.onrender.com/javascript_alerts");
  });


  test("Check(): checks the radio button and check boxes if they haven't been checked yet", async ({ page }) => {

    // let checkboxesLink = page.locator("text='Checkboxes'");
    let checkboxesLink = page.locator("//button[@onclick='jsAlert()']");
    await checkboxesLink.click();

    // pause for 3 seconds.

   
   
  });

  test("Uncheck: unchecks the radio button and check boxes if they haven't been unchecked yet", async ({ page }) => {
    let checkboxesLink = page.locator("//button[@onclick='jsConfirm()']");
    await checkboxesLink.click();



  });

  
     test("SelectOption(): used for dropdown boxes with select tagname", async ({ page }) => {
    
    await page.goto("https://the-internet-5chk.onrender.com/dropdown");

    const simpleDropdown = page.locator("#dropdown");

    await simpleDropdown.selectOption({ index: 1 });

});

    // await simpleDropdown.selectOption("1"); // selecting by the value.
    // await simpleDropdown.selectOption({label: "Option 1"}); // selecting by text
   // selecting by index


  });


