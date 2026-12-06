import {test, expect} from '@playwright/test';
import {faker} from '@faker-js/faker';

test('Payload', async({request})=>{

    interface Userpayload {
        name: String;
        email: String;
        gender: String;
        status: String;
        salary?: number; // Optional -> '?'
    } 

    //implemented interface for typessafety, so user can't use incorrect data type in payload
    // can make hardcoded payload dynamis using faker

    function createUserpayload(): Userpayload{
        return{
            'name': faker.person.fullName(),
            'email': faker.internet.email(),
            'gender': 'Male',
            'status': 'active'
        }
    }
    const userpayload: Userpayload = createUserpayload();

    const result = await request.post('https://www.gorest.co.in/public/v2/users',{
        headers:{
            'Authorization': 'Bearer ${token}',
            'Accept': 'application/json'
        },
        data:userpayload
    });    
})