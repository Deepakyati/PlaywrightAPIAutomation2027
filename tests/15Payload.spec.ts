import {test, expect} from '@playwright/test';

test('Payload', async({request})=>{

    interface Userpayload {
        name: String;
        email: String;
        gender: String;
        status: String;
    } 
    //implemented interface for typessafety, so user can't use incorrect data type in payload
    const userpayload: Userpayload = {
        'name': 'Deepak',
        'email': 'deepak@yati.com',
        'gender': 'Male',
        'status': 'active'

    }

    const result = await request.post('https://www.gorest.co.in/public/v2/users',{
        headers:{
            'Authorization': 'Bearer ${token}',
            'Accept': 'application/json'
        },
        data:userpayload
    }
    );
    

    expect(result.status()).toBe(503);

    
})