//utility function - create a utility function to validate the api status

//suppose, to validate the status of multiple APIS, instead of repeating status().toBe(201)
//Create utility function that can perform validation
// This centralizes status validation and make tests cleaner.

import {test, expect, request} from '@playwright/test';
import { validateStatus } from './12helperfunction';    

test('testrequest', async({request})=>{
    const res1 = await request.get('https://jobs.postmanatwork.com/status');
    validateStatus(res1, 200);
})

test('')

