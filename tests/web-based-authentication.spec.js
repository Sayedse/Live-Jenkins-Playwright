import { test } from '@playwright/test';
require('dotenv').config();



test('Bypass authentication by embedding credentials in URL', async ({ page }) => {

  const username = process.env.PRACTICE_USERNAME;
  const password = process.env.PRACTICE_PASSWORD;

  await page.goto(`https://${username}:${password}@the-internet-5chk.onrender.com/basic_auth`);

  console.log(process.env.PRACTICE_USERNAME);
  console.log(process.env.PRACTICE_PASSWORD);

});

test('Bypass authentication by encoding the credentials base64 format', async ({ page }) => {
    
    const username = process.env.PRACTICE_USERNAME;
    const password = process.env.PRACTICE_PASSWORD;

    let encodedCredential = Buffer.from(`${username}:${password}`).toString("base64");

    await page.setExtraHTTPHeaders({'Authorization': `Basic ${encodedCredential}`});

    await page.goto("https://the-internet-5chk.onrender.com/basic_auth");

    await page.waitForTimeout(3000);

});