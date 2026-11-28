const { test, expect } = require('../fixtures/testFixtures');
const { loginAsAdmin } = require('../utils/helpers');

// TC_02: Verify Dashboard loads
test('TC_02 - Verify Dashboard loads', async ({ loginPage, dashboardPage }) => {

    await loginAsAdmin(loginPage, dashboardPage);

    await expect(dashboardPage.dashboardHeading).toBeVisible();

});

// TC_03: Verify Dashboard user menu
test('TC_03 - Verify Dashboard user menu', async ({ loginPage, dashboardPage }) => {

    await loginAsAdmin(loginPage, dashboardPage);

    await dashboardPage.openProfileMenu();

    await expect(dashboardPage.logoutOption).toBeVisible();

});