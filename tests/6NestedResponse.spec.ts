import {test, expect, request} from '@playwright/test';

test('nested', async({request})=>{

    const resp = await request.get('https://jsonplaceholder.typicode.com/users');

    const users = await resp.json();

    for (const user of users){

        //.toMatchObject
        //.toEqual

        expect(user).toEqual({
            id: expect.any(Number),
            name: expect.any(String),
            username: expect.any(String),
            email: expect.stringMatching(/@/),
            address:{
                street: expect.any(String),
                suite: expect.any(String),
                city: expect.any(String),
                zipcode: expect.any(String),
                geo: {
                    lat: expect.any(String),
                    lng: expect.any(String)
                }
            },
            phone: expect.any(String),
            website: expect.any(String),
            company:{
                name: expect.any(String),
                catchPhrase: expect.any(String),
                bs: expect.any(String)
            }


        })

    }

    
})