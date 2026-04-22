import { expect } from '@playwright/test';
import { role } from '../utils/constant.spec';

export class LoginPage {

    constructor(page) {
        this.page = page;
        // welcome page elements
        this.welcomeTxt = page.getByText(/Welcome!/);
        this.sectRoleTxt = page.getByText(/select the role you want/);
        this.loginAsAdminBtn = page.getByRole('button', { name: 'Log in as Admin' });
        this.loginAsTeacherBtn = page.getByRole('button', { name: 'Log in as Teacher' });
        // login page elements
        this.teacherBtn = page.getByTestId(/usertypeBtn/);
        this.usernameInput = page.locator('input[name="userName"]');
        this.passwordInput = page.getByRole('textbox', { name: 'Password' });
        this.rememberMeCheckbox = page.getByText('Remember me');
        this.forgetPasswordLnk = page.getByRole('link', { name: 'Forgot password?' });
        this.loginBtn = page.getByRole('button', { name: 'Log In' });
        this.topSchoolLogo = page.locator(".logoImg");
        // logout elements
        this.logoutTxt = page.locator("//div[text()='Logout']");
        this.logoutPopupTitle = page.getByRole('heading', { name: 'Logout' });
        this.youWillBeAskedTxt = page.getByText('You will be asked to enter');
        this.doYouWantTxt = page.getByText('Do you wish to Logout?');
        this.logoutBtn = page.getByRole('button', { name: 'Logout' });
        this.cancelBtn = page.getByRole('button', { name: 'Cancel' });
    }

    /**
     * This method is used to navigate to login page based on given argument.
     * @param {roleType} roleType
     */
    async navigateAdminOrTeacherLoginPage(roleType) {
        await expect(this.welcomeTxt).toBeVisible();
        await expect(this.sectRoleTxt).toBeVisible();
        if (roleType == role.ADMIN) {
            await this.loginAsAdminBtn.click();
        } else if (roleType == role.TEACHER) {
            await this.loginAsTeacherBtn.click();
        } else {
            await console.log('Role has not been defined')
        }
    }

    /**
     * this method is used to login into application.
     * @param {string} username
     * @param {string} password
     */
    async loginIntoApplication(username, password) {
        await this.usernameInput.waitFor({ state: 'visible' });
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await expect(this.rememberMeCheckbox).toBeVisible();
        await expect(this.forgetPasswordLnk).toBeVisible();
        await this.loginBtn.click();
    }

    /**
     * this method is used to logout from the application.
     */
    async logoutFromApplication() {
        await this.topSchoolLogo.waitFor({ state: 'visible' });
        await this.topSchoolLogo.hover();
        await this.logoutTxt.click();
        await expect(this.logoutPopupTitle).toBeVisible();
        await expect(this.youWillBeAskedTxt).toBeVisible();
        await expect(this.doYouWantTxt).toBeVisible();
        await expect(this.logoutBtn).toBeVisible();
        await expect(this.cancelBtn).toBeVisible();
        await this.logoutBtn.click();
    }
}