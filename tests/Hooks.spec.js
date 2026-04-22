import { test, expect } from "@playwright/test";
import { navigateQuestionPaperOfAssessment, loginIntoApplication, navigateAdminOrTeacherLoginPage, logoutFromApplication } from "./TeacherLogin.spec";
import { credentials, role } from "./constant.spec";

test.beforeAll('Navigate to Top School and Teachers Login Page', async () => {
    console.log('Before all text function has been executed...')
})

test.beforeEach('Navigate to Top School Applicaton', async ({ page }) => {
    await page.goto('https://byvidyala.thetopschool.com/');
    await page.waitForLoadState();
    await expect(page).toHaveTitle(/Top School/);
})

test('Login as teacher and navigate to Question Paper Creation page.', async ({ page }) => {
    await navigateAdminOrTeacherLoginPage(page, role.TEACHER);
    await loginIntoApplication(page, credentials.TEACHER_USERNAME, credentials.TEACHER_PASSWORD);
    await navigateQuestionPaperOfAssessment(page);
    console.log("Is page closed inside test?", page.isClosed());
})

test('Login as admin and navigate to Question Pager Creation.', async ({page}) => {
    await navigateAdminOrTeacherLoginPage(page ,role.ADMIN);
    await loginIntoApplication(page, credentials.ADMIN_USERNAME , credentials.ADMIN_PASSWORD);
    await navigateQuestionPaperOfAssessment(page);
})


test.afterEach('Apply all the browser navigation', async ({ page }) => {
    console.log("Is page closed inside test?", page.isClosed());
    await logoutFromApplication(page);
})


test.afterAll('Close the browser', async () => {
    console.log('After all text function has been executed...')
})