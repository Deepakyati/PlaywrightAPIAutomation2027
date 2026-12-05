import {test, expect} from '@playwright/test';

test('Response time', async({request})=>{

    const starttime = Date.now();
    console.log(starttime);
})