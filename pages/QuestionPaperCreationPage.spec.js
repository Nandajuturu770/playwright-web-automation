import { page, expect } from "@playwright/test";

export class QuestionPaperCreationPage {

    constructor(page) {
        this.page = page;
        this.backBtn = page.getByTestId('ArrowBackIosIcon').locator('path');
        this.selectQuestionsToContinueTxt = page.getByText('Select Questions to continue');
        this.questionPaperDetailsTxt = page.getByRole('heading', { name: 'Question Paper Details' });
        this.specifyWhichGradeAndTxt = page.getByText('Specify which grade and');
        this.nameOfExaminationTxtFd = page.getByRole('textbox', { name: 'Name of Examination *' });
        this.selectGradeDropdown = page.getByRole('button', { name: 'Without label' });
        this.selectSectionDropdown = page.locator(`//label[text()='Section(s)']/following-sibling::div/div[@role]`);
        this.selectSubjectDropdown = page.locator(`//label[text()='Subject(s)']/following-sibling::div/div[@role]`);
        this.selectChaptersToGenerateTxt = page.getByRole('heading', { name: 'Select Chapters to Generate' });
        this.youCanSelectMultipleTxt = page.getByText('You can select multiple');
        this.selectChapterDropdown = page.locator(`//label[text()='Chapter(s)']/following-sibling::div/div[@role]`);
        this.selectQuestionTxt = page.getByRole('heading', { name: 'Select Questions' });
        this.selectYourFiltersToFindTxt = page.getByText('Select your filters to find');
        this.questionCheckbox = page.locator(`input[type='checkbox']`);
        this.totalSelectedQuestionNumberTxt = page.locator(`//label[text()='Total Selected Questions ']/following-sibling::div/input`);
        this.calculatedMarksTxt = page.locator(`//label[text()='Calculated Marks ']/following-sibling::div/input`);
        this.checkCircleIcon = page.locator(`div.checkMarkcircle>img`);
        // buttons
        this.nextBtn = page.getByRole('button', { name: 'Next' });
        this.cancelBtn = page.getByRole('button', { name: 'Cancel' });
        this.generateQuestionPaperBtn = page.getByRole('button', { name: 'Generate Question paper' });
        // confirmation popup
        this.popupCancelBtn = page.getByTestId('CloseIcon');
        this.unsaveChangesTxt = page.getByRole('heading', { name: 'Unsaved Changes', exact: true });
        this.youHaveUnsavedChangesTxt = page.getByRole('heading', { name: 'You have unsaved changes that' });
        this.continueEditingBtn = page.getByRole('button', { name: 'Continue Editing' });
        this.exitBtn = page.getByRole('button', { name: 'Exit' });
    }

    /**
     * This method is used to verify the question paper creation.
     */
    async verifyQuestionPaperCreationPage() {
        await this.selectQuestionsToContinueTxt.waitFor({ state: 'visible' });
        await expect(this.backBtn).toBeVisible();
        await expect(this.selectQuestionsToContinueTxt).toBeVisible();
        await expect(this.questionPaperDetailsTxt).toBeVisible();
        await expect(this.specifyWhichGradeAndTxt).toBeVisible();
        await expect(this.nameOfExaminationTxtFd).toBeVisible();
        const  randomQuestionPaperName = `Question Paper ${Math.floor(Math.random() * 1000)}`;
        await this.nameOfExaminationTxtFd.fill(randomQuestionPaperName);
        await expect(this.selectGradeDropdown).toBeVisible();
        await expect(this.selectSectionDropdown).toBeVisible();
        await expect(this.selectSubjectDropdown).toBeVisible();
        await expect(this.selectChaptersToGenerateTxt).toBeVisible();
        await expect(this.youCanSelectMultipleTxt).toBeVisible();
        await expect(this.selectChapterDropdown).toBeVisible();
        await expect(this.selectQuestionTxt).toBeVisible();
        await expect(this.selectYourFiltersToFindTxt).toBeVisible();
        await expect(this.questionCheckbox.first()).toBeVisible();
        await expect(this.totalSelectedQuestionNumberTxt).toBeVisible();
        await expect(this.calculatedMarksTxt).toBeVisible();
        await expect(this.checkCircleIcon.first()).toBeVisible();
        await expect(this.nextBtn).toBeVisible();
        await expect(this.cancelBtn).toBeVisible();
        await expect(this.generateQuestionPaperBtn).toBeVisible();
        await this.backBtn.
    }
}