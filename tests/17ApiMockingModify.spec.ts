import {test, expect} from '@playwright/test';

test("mocks a fruit and doesn't call api", async ({ page }) => {

  // Mock the api call before navigating to actual server

  await page.route('https://demo.playwright.dev/api-mocking/api/v1/fruits', async route => {

    //route.fetch() call the real API, and give the real response
    const response = await route.fetch();
    const responseBody = await response.json();

    responseBody.push({ name: 'Strawberry', id: 101 });

    //fulfill
    await route.fulfill({ response, json: responseBody });
  });

  // Go to the page
  await page.goto('https://demo.playwright.dev/api-mocking');

  await page.pause();
});