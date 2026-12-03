import {test, expect, request} from '@playwright/test';

test('nested', async({request})=>{

    const resp = await request.get('https://jsonplaceholder.typicode.com/users');

    const response = await resp.json();
})