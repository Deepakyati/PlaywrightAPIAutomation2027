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

        await dialog.dismiss();
    })

    //await page.getByRole('button',{'name': 'Click for JS Alert'}).click();

    await page.getByRole('button',{'name': 'Click for JS Confirm'}).click();
    await page.waitForTimeout(5000);

})