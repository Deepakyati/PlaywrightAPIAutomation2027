//Alert  - OK
//Confirm - OK, Cancel
//Prompt - Input....., OK, Cancel

// browser dialog - dedicated 'dialog' event
//listners 

import {test, expect} from '@playwright/test';

test('javascript alerts', async({page})=>{

    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');4

    await page.waitForTimeout(4000);

    page.on('dialog', async dialog => {

        console.log(await dialog.message());
        await dialog.accept('Hi Deepak');
    })

    //await page.getByRole('button',{'name': 'Click for JS Alert'}).click();

    //await page.getByRole('button',{'name': 'Click for JS Confirm'}).click();

    await page.getByRole('button',{'name': 'Click for JS Prompt'}).click();

    await page.waitForTimeout(5000);

})