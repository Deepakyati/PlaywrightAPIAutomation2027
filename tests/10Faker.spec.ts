//npm install @faker-js/faker

import {test, expect} from '@playwright/test';
import { faker } from "@faker-js/faker";    

test ('Faker dynamic data', async({request})=>{

    const requestBody = {

        'name': faker.person.fullName(),
        'email': faker.internet.email(),
        'gender': 'male',
        'status': 'active'
    }

    const res = await request.post('https://www.gorest.co.in/rest-console',{
        headers:{
            'Authorization': 'Bearer kjdsghdfkljg8957467hrkgdh89454',
            'Accept': 'application/json'
        },
        
        data:requestBody
    })

    const resBody = res.json();
    console.log(resBody);
})