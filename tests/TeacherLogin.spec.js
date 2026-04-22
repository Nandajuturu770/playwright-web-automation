import { test, expect } from '@playwright/test';
import { role, credentials } from './constant.spec';

const url = 'https://byvidyala.thetopschool.com/';

test('Verify user is able to see the top school login screen', async ({ page }) => {
    await page.goto('https://byvidyala.thetopschool.com/');
    await page.waitForLoadState();
    await expect(page).toHaveTitle(/Top School/);
    await page.locator("[class*='loginLogo']>img").isVisible();
    await page.locator("img[class*='tchLoginTpRig']").isVisible();
    await page.getByText(/Welcome to Top School/).isVisible();
    await page.getByText(/A smart learning management system /).isVisible();
    await page.locator("img[class='tchLoginBotLft']").isVisible();
    await page.getByText(/Welcome!/).isVisible();
    await page.getByText(/select the role you want/).isVisible();
    await page.getByTestId(/usertypeBtn/).nth(1).click();
})

test('Verify teacher is able to login into application with valid credentials', async ({ page }) => {
    await page.goto('https://byvidyala.thetopschool.com/');
    await page.waitForLoadState();
    await expect(page).toHaveTitle(/Top School/);
    await navigateAdminOrTeacherLoginPage(page, role.TEACHER);
    await loginIntoApplication(page, credentials.TEACHER_USERNAME, credentials.TEACHER_PASSWORD);
    await logoutFromApplication(page);
})

export const navigateToTeacherLoginPage = async function (page) {
    await page.goto(url);
    await page.waitForLoadState();
    await expect(page).toHaveTitle(/Top School/);
    await page.getByText(/Welcome!/).isVisible();
    await page.getByText(/select the role you want/).isVisible();
    await page.getByTestId(/usertypeBtn/).nth(1).click();
}

export const navigateQuestionPaperOfAssessment = async function (page) {
    const topSchoolLogo = page.locator("img.logoImg");
    await topSchoolLogo.waitFor({ state: 'visible' });
    await topSchoolLogo.hover();
    const assessment = page.locator("//div[text()='Assessment']");
    await assessment.waitFor({ state: 'visible' });
    await assessment.click();
    const questionPageBtn = page.locator("//div[text()='Question Paper']");
    await questionPageBtn.waitFor({ state: 'visible' });
    await questionPageBtn.click();
}

export const loginIntoApplication = async function (page, username, password) {
    const usernameInput = await page.locator('input[name="userName"]');
    await expect(usernameInput).toBeVisible();
    await usernameInput.fill(username);
    await page.getByRole('textbox', { name: 'Password' }).click();
    await page.getByRole('textbox', { name: 'Password' }).fill(password);
    await expect(page.getByText('Remember me')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Forgot password?' })).toBeVisible();
    await page.getByRole('button', { name: 'Log In' }).click();
    await page.getByText(/Your Dashboard/).isVisible();
}


export const navigateAdminOrTeacherLoginPage = async function (page, roleType) {
    if (roleType == role.ADMIN) {
        await page.getByRole('button', { name: 'Log in as Admin' }).click();
    } else if (roleType == role.TEACHER) {
        await page.getByRole('button', { name: 'Log in as Teacher' }).click();
    } else {
        console.log('Role has not been defined')
    }
}

export const logoutFromApplication = async function (page) {
    const topSchoolLogo = page.locator(".logoImg");
    await topSchoolLogo.waitFor({ state: 'visible' });
    await topSchoolLogo.hover();
    await page.locator("//div[text()='Logout']").click();
    await expect(page.getByRole('heading', { name: 'Logout' })).toBeVisible();
    await expect(page.getByText('You will be asked to enter')).toBeVisible();
    await expect(page.getByText('Do you wish to Logout?')).toBeVisible();
    let logoutBtn = await page.getByRole('button', { name: 'Logout' });
    await expect(logoutBtn).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cancel' })).toBeVisible();
    await logoutBtn.click();
}
