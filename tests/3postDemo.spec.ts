import {test, expect, request} from '@playwright/test';


//POST Request
test.skip('post demo', async({request})=>{

    const response = await request.post('https://api.restful-api.dev/objects/ff808181a2289a8e01a2384a877e5b6e',{

        headers:{
            'Content-type': 'application/json'
        },
        data:{
            "id": "7",
            "name": "Apple MacBook Pro 16",
            "data": {
                "year": 2026,
                "price": 184449.99,
                "CPU model": "Intel Core i9 deepak",
                "Hard disk size": "1 TB"
            },
            "createdAt": "2022-11-21T20:06:23.986Z"
            }

    })

    const responseBody = await response.json();
    console.log(responseBody);
    await expect(responseBody.name).toBe('Apple MacBook Pro 16');
    await expect(responseBody.data.year).toBe(2026);

})
//GET request
test.skip('get data', async({request})=>{
    const responseGet = await request.get('https://api.restful-api.dev/objects',
        {
            params:{
                "CPU model": "Intel Core i9 deepak"
            }
        }
    )

    await expect(responseGet.status()).toBe(200);
    const responsejson = await responseGet.json();
    console.log(responsejson);
})

//PUT Request
test('PUT request', async({request})=>{

    const responsePut = await request.put('https://api.restful-api.dev/objects/ff808181a2289a8e01a2384a877e5b6e',{

        headers:{
            'Content-type': 'application/json'
        },
        data:{
            "id": "7",
            "name": "Apple MacBook Pro deepak",
            "data": {
                "year": 2026,
                "price": 18444999,
                "CPU model": "Intel Core i9 deepak",
                "Hard disk size": "1 TB"
            },
            "createdAt": "2022-11-21T20:06:23.986Z"
            }

    })

    const responsePutBody = await responsePut.json();
    console.log(responsePutBody);
    await expect(responsePutBody.name).toBe('Apple MacBook Pro deepak');



})