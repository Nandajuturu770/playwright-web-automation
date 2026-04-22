import { chromium , expect} from "@playwright/test";
import { loginIntoApplication } from "./TeacherLogin.spec";
import test from "node:test";

let page;

(async()=> {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    page = await context.newPage();
    page.goto('https://byvidyala.thetopschool.com/');
    expect(page).toHaveTitle('Top School');
    page.close();
})();

test('Verify user is able to login into application with valid credentials', async ({page})=>{
    loginIntoApplication(page);
})
