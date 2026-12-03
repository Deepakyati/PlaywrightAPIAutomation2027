import { test, expect } from '@playwright/test';

test('has title', async ({ request }) => {
  
  const response = await request.head('https://api.restful-api.dev/objects');
  console.log(response);
  console.log(response.status());

// will return nothing, becuse response body is not coming because we requested HEAD request
//only Headers will come with HEAD request not Body
//
  console.log(await response.text());
});

