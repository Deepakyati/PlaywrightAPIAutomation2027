import {test, expect, request} from '@playwright/test';

test ('Assertion', async({request})=>{

    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');

    const responseBody = await response.json();

    expect(responseBody).toMatchObject({
        userId: expect.any(Number),
        id:1,
        title: expect.any(String)
    })

    console.log(responseBody);
})

test.only('Assertion Array', async({request})=>{

    const response = await request.get('https://jsonplaceholder.typicode.com/posts');

    const responseBody1 = await response.json();

//validation if response is Array
    expect(Array.isArray(responseBody1)).toBeTruthy();
    expect(responseBody1).toHaveLength(100);

//Validating all elements of Array with loop
    for(const post of responseBody1){
        expect(post).toMatchObject(
        {
        userId: expect.any(Number),
        id:expect.any(Number),
        title: expect.any(String)
        }
    )
    } 
})