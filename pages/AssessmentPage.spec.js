import { page , locator } from '@playwright/test';
import { expect } from '@playwright/test';
import { questionPaperGenerateTypes, questionPaperCreationTypes } from '../utils/constant.spec';

export class AssessmentPage {

    constructor(page) {
        this.page = page;
        // Headings
        this.headingAssessmentsTxt = page.getByRole('heading', { name: 'Assessments' });
        this.questionPapersTabBtn = page.getByRole('tab', { name: 'Question Papers' });
        this.evaluationTabBtn = page.getByRole('tab', { name: 'Evaluation' });
        this.questionBankTabBtn = page.getByRole('tab', { name: 'Question Bank' });
        // Question list page
        this.searchTextbox = page.getByRole('textbox', { name: 'Search Question Papers...' });
        this.createQuestionPaperBtn = page.getByRole('button', { name: 'Create New Question Paper' });
        this.checkboxHeader = page.getByRole('columnheader', { name: 'Checkbox demo' }).getByLabel('Checkbox demo');
        this.selectAllCheckBox1 = page.locator("//th[.='Question Paper Name']/preceding-sibling::*").nth(1);
        this.questionPaperNameTxt = page.getByText('Question Paper Name');
        this.classSubjectTxt = page.getByText('Class& Subject');
        this.styleTxt = page.getByText('Style');
        this.typeTxt = page.getByText('Type', { exact: true });
        this.marksTxt = page.getByText('Marks', { exact: true });
        this.statusTxt = page.getByText('Status');
        this.actionsTxt = page.getByText('Actions');
        // Question paper creation types buttons
        this.autoGenerationBtn = page.locator(`//h4[text()='Auto generation']`);
        this.manualCreationBtn = page.locator(`//h4[text()='Manual generation']`);
        // Select question paper creation popup
        this.popupCloseBtn = page.locator('.MuiSvgIcon-root.MuiSvgIcon-fontSizeMedium.cursorPointer > path');
        this.formativeTxt = page.getByText('Formative (Informal)');
        this.formativeImg = page.getByRole('img', { name: 'leftImage' }).first();
        this.formativeCreateQuestionTxt = page.getByText('Create question paper to');
        this.formativeCreateAssessBtn = page.getByRole('button', { name: 'Create Assessment' }).first();
        this.summativeTxt = page.getByText('Summative (Formal)');
        this.summativeImg = page.getByRole('img', { name: 'leftImage' }).nth(1);
        this.summativeCreateQuestionTxt = page.getByText('Create question paper and');
        this.summativeCreateAssessBn = page.getByRole('button', { name: 'Create Assessment' }).nth(1);
    }

    /**
     * This method is used to verify all the elements on assessment page.
     */
    async verifyAssessmentPage() {
        this.page.waitForLoadState();
        await expect(this.headingAssessmentsTxt).toBeVisible();
        await expect(this.questionPapersTabBtn).toBeVisible();
        await expect(this.questionBankTabBtn).toBeVisible();
        await expect(this.evaluationTabBtn).toBeVisible();
        await this.searchTextbox.waitFor({ state: 'visible' });
        await expect(this.searchTextbox).toBeVisible();
        await expect(this.createQuestionPaperBtn).toBeVisible();
        await expect(this.checkboxHeader).toBeVisible();
        await expect(this.questionPaperNameTxt).toBeVisible();
        await expect(this.classSubjectTxt).toBeVisible();
        await expect(this.styleTxt).toBeVisible();
        await expect(this.typeTxt).toBeVisible();
        await expect(this.marksTxt).toBeVisible();
        await expect(this.statusTxt).toBeVisible();
        await expect(this.actionsTxt).toBeVisible();
    }

    async navigateTabBasedOnTabName() { }

    /**
     * This method is used to navigate to select question paper creation type popup based on question paper generation type.
     * @param {questionPaperGenerateTypes} creationType - type of question paper generation.
     */
    async navigateToSelectQuestionPaperCreationBasedOnGenerateType(questionPaperGenerationType) {
        this.createQuestionPaperBtn.waitFor({ state: 'visible' })
        await this.createQuestionPaperBtn.click();
        await this.autoGenerationBtn.waitFor({ state: 'visible' });
        switch (questionPaperGenerationType) {
            case questionPaperGenerateTypes.AUTO_GENERATION:
                await this.autoGenerationBtn.click();
                break;
            case questionPaperGenerateTypes.MANUAL_GENERATION:
                await this.manualCreationBtn.click();
                break;
            default:
                console.log('Invalid question paper creation type provided');
                break;
        }
    }


    /**
     * This method is used to verify all the elements in select question paper creation type popup.
     * @param {boolean} closePopup - true for close else false.
     */
    async verifySelectQuestionPaperCreationPopup(closePopup) {
        await this.popupCloseBtn.waitFor({ state: 'visible' });
        await expect(this.popupCloseBtn).toBeVisible();
        await expect(this.formativeTxt).toBeVisible();
        await expect(this.formativeImg).toBeVisible();
        await expect(this.formativeCreateQuestionTxt).toBeVisible();
        await expect(this.formativeCreateAssessBtn).toBeVisible();
        await expect(this.summativeTxt).toBeVisible();
        await expect(this.summativeImg).toBeVisible();
        await expect(this.summativeCreateQuestionTxt).toBeVisible();
        await expect(this.summativeCreateAssessBn).toBeVisible();
        if(closePopup === true){
            await this.popupCloseBtn.click();
        }
    }

    /**
     * This method is used to navigate to question paper create page based on given question pager  creation type.
     * @param {questionPaperCreationTypes} creationType - type of question paper creation.
     */
    async navigateToQuestionPageCreationPageBasedOnQuestionPaperCreationType(creationType) {
        await this.formativeTxt.waitFor({ state: 'visible' });
        switch (creationType) {
            case questionPaperCreationTypes.FORMATIVE:
                await this.formativeCreateAssessBtn.click();
                break;
            case questionPaperCreationTypes.SUMMATIVE:
                await this.summativeCreateAssessBn.click();
                break;
            default:
                console.log('Invalid question paper creation type provided');
                break;
        }
    }
}