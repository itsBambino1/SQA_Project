const { test, expect } = require('../fixtures/testFixtures');

// TC_01: Login with valid credentials
test('TC_01 - Login with valid credentials', async ({ loginPage }) => {

    await loginPage.open();

    await loginPage.login('Admin', 'admin123');

    await expect(loginPage.page).toHaveURL(/dashboard/);
    await expect(loginPage.page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

});

// TC_21: Login with one-character username
test('TC_21 - Login with one-character username', async ({ loginPage }) => {

    await loginPage.open();

    await loginPage.login('A', 'Invalid123');

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText('Invalid credentials');

});