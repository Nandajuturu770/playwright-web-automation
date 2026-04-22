import { test as base } from '@playwright/test';
import { page } from '@playwright/test';
import { urls, credentials, role } from '../../utils/constant.spec.js';
import { LoginPage } from '../../pages/LoginPage.spec.js'

export const test = base.extend({
    loginSetup: async ({ page }, use) => {
        await page.goto(urls.TEACHER_URL);
        let loginPage = new LoginPage(page);
        await loginPage.navigateAdminOrTeacherLoginPage(role.ADMIN);
        await loginPage.loginIntoApplication(credentials.ADMIN_USERNAME, credentials.ADMIN_PASSWORD);
        await use(page);
    }
});