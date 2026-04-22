import { test } from "@playwright/test";

test.beforeAll('Set up all the required inputs', async () => {
    await console.log('All input have been implemented...');
})

test.beforeEach('Before each function', async ({ page }) => {
    await console.log('before each function object reference :' + page);
})

test('Before each function', async ({ page }) => {
    await console.log('Test function object reference :' + page);
})

test.afterEach('After each function', async ({ page }) => {
    await console.log('After each function object reference :' + page);
})

test.afterAll('All set ups have been cleared...', async () => {
    await console.log('All set ups have been cleared.');
})