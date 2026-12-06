//Negative testing
//
//
//
//
//
//
//
//




import {test, expect} from '@playwright/test';

test('Negative testing', async({request})=>{


    const result = await request.get('https://jobs.postmanatwork.com/abc');
    // abc link is not available

    expect(result.status()).toBe(503);

    
})