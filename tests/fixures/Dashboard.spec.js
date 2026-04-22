import { LoginPage } from "../../pages/LoginPage.spec";
import { test, expect } from "./LoginFixture.spec";

test('Navigate to dashboard', async ({loginSetup}) => {
    let loginPage = new LoginPage(loginSetup);
    await loginPage.logoutFromApplication();
});