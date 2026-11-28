const { test, expect } = require('../fixtures/testFixtures');

// TC_02: Verify Dashboard loads
test('TC_02 - Verify Dashboard loads', async ({ loginPage, dashboardPage }) => {

    await loginPage.open();
    await loginPage.login('Admin', 'admin123');

    await dashboardPage.verifyDashboard();

    await expect(dashboardPage.dashboardHeading).toBeVisible();

});

// TC_03: Verify Dashboard user menu
test('TC_03 - Verify Dashboard user menu', async ({ loginPage, dashboardPage }) => {

    await loginPage.open();
    await loginPage.login('Admin', 'admin123');

    await dashboardPage.verifyDashboard();
    await dashboardPage.openProfileMenu();

    await expect(dashboardPage.logoutOption).toBeVisible();

});