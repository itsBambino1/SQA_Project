const { test, expect } = require('../fixtures/testFixtures');

// Helper: Login and open Leave module
async function openLeaveModule(loginPage, dashboardPage) {

    await loginPage.open();
    await loginPage.login('Admin', 'admin123');

    await dashboardPage.verifyDashboard();
    await dashboardPage.navigateToLeave();

    await dashboardPage.page.waitForURL(/leave\/viewLeaveList/);
}

// TC_17: Open Leave module
test('TC_17 - Open Leave module', async ({ loginPage, dashboardPage, leavePage }) => {

    await openLeaveModule(loginPage, dashboardPage);

    await expect(leavePage.employeeNameField).toBeVisible();
    await expect(leavePage.searchButton).toBeVisible();

});

// TC_18: Search Leave using employee filter
test('TC_18 - Search Leave using employee filter', async ({ loginPage, dashboardPage, leavePage }) => {

    await openLeaveModule(loginPage, dashboardPage);

    await leavePage.searchLeaveByEmployee('Linda Anderson');

    await expect(dashboardPage.page.getByRole('table')).toBeVisible();

});

// TC_19: Invalid date range
test('TC_19 - Search with invalid date range', async ({ loginPage, dashboardPage, leavePage }) => {

    await openLeaveModule(loginPage, dashboardPage);

    await leavePage.searchInvalidDateRange('2026-20-11', '2026-19-11');

    await expect(leavePage.searchButton).toBeVisible();

});

// TC_24: Same start and end date
test('TC_24 - Search with same start and end date', async ({ loginPage, dashboardPage, leavePage }) => {

    await openLeaveModule(loginPage, dashboardPage);

    await leavePage.searchDateRange('2026-20-11', '2026-20-11');

    await expect(leavePage.searchButton).toBeVisible();

});

// TC_25: Adjacent dates
test('TC_25 - Search with adjacent dates', async ({ loginPage, dashboardPage, leavePage }) => {

    await openLeaveModule(loginPage, dashboardPage);

    await leavePage.searchDateRange('2026-20-11', '2026-21-11');

    await expect(leavePage.searchButton).toBeVisible();

});