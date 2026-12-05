import { expect } from "@playwright/test";

export function validateStatus(response, expectedStatus: number){
    expect(response.status()).toBe(expectedStatus);
}