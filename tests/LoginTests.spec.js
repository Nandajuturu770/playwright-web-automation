import {test , expect} from '@playwright/test'
import { LoginPage } from '../pages/LoginPage.spec'
import {urls, credentials, role } from './constant.spec';

let loginPage;

test.beforeEach('Navigate to application', async ({page}) => {
    await page.goto(urls.TEACHER_URL);
    await page.waitForLoadState();
    await expect(page).toHaveTitle(/Top School/);
})

test('Login into teacher application', async({page}) => {
    loginPage = new LoginPage(page);
    await loginPage.navigateAdminOrTeacherLoginPage(role.TEACHER);
    await loginPage.loginIntoApplication(credentials.TEACHER_USERNAME, credentials.TEACHER_PASSWORD);
})

test('Login into admin application', async({page}) => {
    loginPage = new LoginPage(page);
    await loginPage.navigateAdminOrTeacherLoginPage(role.ADMIN);
    await loginPage.loginIntoApplication(credentials.ADMIN_USERNAME, credentials.ADMIN_PASSWORD);
})

test.afterEach(async () => {
    await loginPage.logoutFromApplication();
})

