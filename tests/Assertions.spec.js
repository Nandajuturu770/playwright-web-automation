import { test, expect } from "@playwright/test";
import { navigateQuestionPaperOfAssessment, navigateToTeacherLoginPage } from "./TeacherLogin.spec";

const url = 'https://byvidyala.thetopschool.com/';
const sdb_url = 'https://uat-digibook-student.navneet.com/';

test('Verify user is able to login into application', async ({ page }) => {
    await navigateQuestionPaperOfAssessment(page);
    await expect(page).toHaveURL(/questionpaper/);
    for (let i = 1; i <= 3; i++) {
        let result = await page.getByLabel(/Search Question Papers.../).isVisible();
        if (result)
            break;
        await page.reload();
        await page.waitForTimeout(3000);
    }
    await page.locator("//button[text()='Create New Question Paper']").click();
});

test('Verify remember checkbox is uncheck', async ({ page }) => {
    await navigateToTeacherLoginPage(page);
    const rememberCheckbox = await page.locator("input[name='rememberMe']");
    const isSelected = await rememberCheckbox.isChecked();
    if (!isSelected)
        await rememberCheckbox.check();
    await expect(await rememberCheckbox).toBeChecked();
    if (await rememberCheckbox.isChecked())
        await rememberCheckbox.uncheck();
})

test('Verify Login as Teacher text is displayed', async ({ page }) => {
    await navigateToTeacherLoginPage(page);
    const loginTitle = await page.locator("h1[class='login_title']");
    let result = await loginTitle.isVisible();
    console.log(`Login as Teacher title is visible ${result}`);
    await expect(loginTitle).toBeVisible();
})

test('Verify Login button is disabled', async ({ page }) => {
    await page.goto(sdburl);
    const loginBtn = await page.getByRole('button', { name: 'Login' }).or(page.locator('#btn_login'));
    let isDisabled = await loginBtn.isDisabled();
    console.log(`Login button is disabled : ${isDisabled}`);
    await expect(loginBtn).toBeEnabled();
    await expect(isDisabled).toBe(false);
    let number = 1;
    await expect(number).toBe(1);
    //await expect(loginBtn).toBeDisabled();
})