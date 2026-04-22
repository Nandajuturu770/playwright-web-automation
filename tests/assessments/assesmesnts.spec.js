import { test } from "../fixures/LoginFixture.spec";
import { DashboardPage } from "../../pages/DashboardPage.spec";
import { AssessmentPage } from "../../pages/AssessmentPage.spec";
import { menu, assessmentMenu , questionPaperCreationTypes, questionPaperGenerateTypes } from "../../utils/constant.spec";

let page;

test.beforeEach('Verify teacher is able to login with validate credentials.',async ({loginSetup}) => {
    page = loginSetup;
});

test ('Verify teacher is able to see all the menu list in dashboard page', async ({page}) => {
    let dashboardPage = new DashboardPage(page);
    await dashboardPage.verifyUserIsAbleToSeeAllMenuList();
});

test('Verify teacher is able to see all the elements in Assessments page', async ({page}) => {
    let dashboardPage = new DashboardPage(page);
    let assessmentPage = new AssessmentPage(page);
    await dashboardPage.navigateModulesBasedOnModuleName(menu.ASSESSMENT);
    await dashboardPage.navigateToAssessmentModulesBasedOnFeatureName(assessmentMenu.QUESTION_PAPER);
    await assessmentPage.verifyAssessmentPage();
    await assessmentPage.navigateToSelectQuestionPaperCreationBasedOnGenerateType(questionPaperGenerateTypes.AUTO_GENERATION);
    await assessmentPage.verifySelectQuestionPaperCreationPopup(true);
    await assessmentPage.navigateToSelectQuestionPaperCreationBasedOnGenerateType(questionPaperGenerateTypes.MANUAL_GENERATION);
    await assessmentPage.navigateToQuestionPageCreationPageBasedOnQuestionPaperCreationType(questionPaperCreationTypes.SUMMATIVE);
});