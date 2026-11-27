
const { test, expect } = require('../fixtures/testFixtures');

test('Verify OrangeHRM login page loads', async ({ loginPage }) => {

    await loginPage.open();

    await expect(loginPage.usernameField).toBeVisible();
    await expect(loginPage.passwordField).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();

});
