const { expect } = require('chai');
const { buildDriver } = require('../driver');
const LoginPage = require('../pages/LoginPage');
const data = require('../testData');

describe('Q1 - Login with locked_out_user and verify error message', function () {

    let driver;
    let loginPage;

    before(async function () {
        driver = await buildDriver();
        loginPage = new LoginPage(driver);
    });

    after(async function () {
        if (driver) await driver.quit();
    });

    it('should show the locked-out error message', async function () {
        await loginPage.open();
        await loginPage.login(data.users.locked, data.password);

        const errorText = await loginPage.getErrorMessage();
        console.log('   Actual error:', errorText);

        expect(errorText).to.equal(data.lockedOutError);
    });
});
