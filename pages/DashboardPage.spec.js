import {menu} from '../utils/constant.spec.js';
import { expect } from '@playwright/test';

export class DashboardPage {
    
    constructor(page) {
        this.page= page;
        this.topSchoolLogo = page.locator("img.logoImg");
        this.yourDashboardTxt = page.locator("//p[text()='Your Dashboard']");
        this.assessment = page.locator("//div[text()='Assessment']");
        this.questionPageBtn = page.locator("//div[text()='Question Paper']");
    }

    /**
     * This method is used to verify user is able to see all the menu list in dashboard page.
     */
    async verifyUserIsAbleToSeeAllMenuList() {
        await this.yourDashboardTxt.waitFor({ state: 'visible' });
        await expect(this.yourDashboardTxt).toBeVisible();
        await expect(this.topSchoolLogo).toBeVisible();
        await this.topSchoolLogo.hover();
        for(let menuName in menu){
            console.log(`${menuName} :: ${menu[menuName]}`);
            const menuLocator = this.page.locator(`//div[text()='${menu[menuName]}']`);
            await menuLocator.waitFor({ state: 'visible' });
            await expect(menuLocator).toBeVisible();
        }
    }

    /**
     * This method is used to navigate to different modules based on module name passed as parameter.
     * @param {menu} menuName - name of the module to which user wants to navigate.
     */
    async navigateModulesBasedOnModuleName(menuName){
        await this.page.waitForLoadState();
        const menuLocator = this.page.locator(`//div[text()='${menuName}']`);
        await this.topSchoolLogo.waitFor({ state: 'visible' });
        await this.topSchoolLogo.hover();
        await menuLocator.waitFor({ state: 'visible' });
        await menuLocator.click();
    }

    /**
     * This method is used to navigate to different modules in assessment page based on feature name passed as parameter.
     */
    async navigateToAssessmentModulesBasedOnFeatureName(assessmentMenuName){
        const assessmentMenuLocator = this.page.locator(`//div[text()='${assessmentMenuName}']`);
        await assessmentMenuLocator.waitFor({ state: 'visible' });
        await assessmentMenuLocator.click();
    }
}