import {test, expect} from '@playwright/test';

const baseURL = 'https://api.restful-api.dev';

test('chaining demo', async({request})=>{
    //Create post ->

    const postResponse = await request.post(`${baseURL}/objects`,{
        headers:{
            'content-type': 'application/json',
        },
        data:{
            "name": "Apple MacBook Pro 16 Deepak",
            "data": {
                "year": 2019,
                "price": 1849.99,
                "CPU model": "Intel Core i9",
                "Hard disk size": "1 TB"
            }
        }
    });

    const POSTResponse = await postResponse.json();
    const productID = POSTResponse.id;

    console.log(productID);

    //GET request for specific product

    const getResponse = await request.get(`${baseURL}/objects/${productID}`);

    await expect(getResponse.status()).toBe(200);


    //PATCH request

    const patchResponse = await request.patch(`${baseURL}/objects/${productID}`,{
        headers:{
            'content-type': 'application/json',
        },
        data:{
            "name": "Apple MacBook Pro 16 Deepak Ultra",
        }
    })

    const PATCHResponse = await patchResponse.json();

    await expect(PATCHResponse.name).toBe('Apple MacBook Pro 16 Deepak Ultra');

    //Delete request

    const DeleteResponse = await request.delete(`${baseURL}/objects/${productID}`);

    expect(DeleteResponse.status()).toBe(200);

    //Get request to confirm product is deleted

    const GetDelete = await request.get(`${baseURL}/objects/${productID}`);

    expect (GetDelete.status()).toBe(404);
})