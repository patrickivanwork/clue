import { Page, expect } from '@playwright/test';

/*
    Function encapsulates the pattern of waiting for an event after a speciffic trigger, and checks the event was successful
*/
export async function clickAndWaitForApiResponse(
    page: Page,
    action: () => Promise<void>,
    urlPart: string
){
    const responsePromise = page.waitForResponse(res =>
        res.url().includes(urlPart)
    );

    await action();

    const response = await responsePromise;

    expect(response.ok()).toBe(true);

    return response;
}