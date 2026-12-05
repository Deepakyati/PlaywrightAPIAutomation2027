import {test, expect} from '@playwright/test';

test('Response time', async({request})=>{

    const starttime = Date.now();
    console.log(starttime);

    await request.get('https://jobs.postmanatwork.com/jobs');

    const endtime = Date.now();

    console.log(endtime);

    const responsetime = endtime-starttime;
    console.log(responsetime);

    expect(responsetime).toBeLessThan(1000);
})