import {test , expect} from '@playwright/test'
import { navigateQuestionPaperOfAssessment } from './TeacherLogin.spec'

test('Verify user is able to create manual Question page', async ({page}) => {
    let questionPageName = "Question Page : "+ new Date().getMilliseconds();
    await navigateQuestionPaperOfAssessment(page);
    await page.getByRole('button', { name: 'Create New Question Paper' }).click();
    await page.getByRole('heading', { name: 'Manual generation' }).click();
    await expect(page.getByText('Formative (Informal)')).toBeVisible();
    await expect(page.getByText('Summative (Formal)')).toBeVisible();
    await expect(page.getByRole('img', { name: 'leftImage' }).first()).toBeVisible();
    await expect(page.getByRole('img', { name: 'leftImage' }).nth(1)).toBeVisible();
    await expect(page.getByRole('button', { name: 'Create Assessment' }).first()).toBeVisible();
    await page.getByRole('button', { name: 'Create Assessment' }).first().click();
    await expect(page.getByRole('heading', { name: 'Question Paper Details' })).toBeVisible();
    await expect(page.getByText('Specify which grade and')).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Name of Examination *' })).toBeVisible();
    await page.getByRole('textbox', { name: 'Name of Examination *' }).click();
    await page.getByRole('textbox', { name: 'Name of Examination *' }).fill(questionPageName);
    await page.getByRole('textbox', { name: 'Name of Examination *' }).press('Enter');
    await page.getByRole('button', { name: 'Without label' }).click();
    await page.getByRole('option', { name: 'Grade' }).click();
    await page.getByRole('button').nth(1).click();
    await page.getByText('Select All').click();
    await page.locator('.MuiBackdrop-root').click();
    await page.getByRole('button').nth(2).click();
    await page.getByRole('menuitem', { name: 'Select All' }).locator('label').click();
    await page.locator('.MuiBackdrop-root').click();
    await expect(page.getByRole('heading', { name: 'Select Chapters to Generate' })).toBeVisible();
    await expect(page.getByText('You can select multiple')).toBeVisible();
    await page.getByRole('button', { name: 'Next' }).click();
    await page.getByRole('button').nth(3).click();
    await page.getByText('Select All').click();
    await page.locator('.MuiBackdrop-root').click();
    await expect(page.getByRole('heading', { name: 'Select Questions' })).toBeVisible();
    await expect(page.getByText('Select your filters to find')).toBeVisible();
    await page.getByRole('button', { name: 'Next' }).click();
    await expect(page.getByText('question', { exact: true })).toBeVisible();
    await expect(page.getByText('marks', { exact: true })).toBeVisible();
    await expect(page.getByText('created by', { exact: true })).toBeVisible();
    await expect(page.getByText('Actions')).toBeVisible();
    await page.getByRole('row', { name: 'Name some animals you can see in a pond, as you have read in ‘Worlds Around Us' }).getByLabel('').check();
    await page.getByRole('row', { name: 'Name some animals you can see in a garden, as you have read in ‘Worlds Around' }).getByLabel('', { exact: true }).check();
    await page.getByRole('row', { name: 'Name some animals you can see in the ocean, as you have read in ‘Worlds Around' }).getByLabel('', { exact: true }).check();
    await page.getByLabel('', { exact: true }).nth(3).check();
    await page.getByLabel('', { exact: true }).nth(4).check();
    await page.getByRole('row', { name: 'Who said these words in the' }).getByLabel('', { exact: true }).check();
    await page.locator('tr:nth-child(7) > td > .MuiFormControlLabel-root > .MuiButtonBase-root > .PrivateSwitchBase-input').check();
    await expect(page.getByRole('img').nth(3)).toBeVisible();
    await expect(page.getByRole('button', { name: 'Generate Question paper' })).toBeVisible();
    await page.getByRole('button', { name: 'Generate Question paper' }).click();
    await expect(page.getByRole('heading', { name: 'Preview Question Paper' })).toBeVisible();
    await expect(page.getByText('You can make edits to the')).toBeVisible();
    await page.getByRole('button', { name: 'Save' }).click();
    await page.getByRole('textbox', { name: 'Search Question Papers...' }).click();
    await page.getByRole('textbox', { name: 'Search Question Papers...' }).fill(questionPageName);
    await page.getByText('ANndakiran').click();
    await expect(page.getByText(questionPageName)).toBeVisible();
})