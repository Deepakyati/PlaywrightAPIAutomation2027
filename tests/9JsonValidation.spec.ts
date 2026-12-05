import {test, expect} from '@playwright/test';

test('Optional test', async({request})=>{

    const response = await request.get('https://api.restful-api.dev/objects');

    const responseBody = await response.json();

    for (const item of responseBody){
        if('data' in item && item.data != null){
            if('year' in item.data){
                console.log(item.data.year);
                expect(typeof item.data.year).toBe('number');
            }
        }
    }
})