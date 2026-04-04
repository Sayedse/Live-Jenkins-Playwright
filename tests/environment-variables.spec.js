import { test } from '@playwright/test';
require('dotenv').config();

test('@env-test Testing environment variables', async ({ page }) => {


    console.log(`Username is: ${process.env.PRACTICE_USERNAME}`);
    console.log(`Password is: ${process.env.PRACTICE_PASSWORD}`);

});


test('Bypass authentication using httpCredentials', async ({ browser }) => {

    const context = await browser.newContext({ httpCredentials: {
            username: process.env.PRACTICE_USERNAME,
            password: process.env.PRACTICE_PASSWORD
        }
    });

    const page = await context.newPage();
    await page.goto('https://the-internet-5chk.onrender.com/basic_auth');

});

