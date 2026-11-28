const { test, expect } = require('../fixtures/testFixtures');

test('TC_20 - Open Recruitment Candidates module', async ({
    loginPage,
    dashboardPage,
    recruitmentPage
}) => {

    // Login
    await loginPage.open();
    await loginPage.login('Admin', 'admin123');

    // Verify Dashboard
    await dashboardPage.verifyDashboard();

    // Open Recruitment
    await dashboardPage.page.getByRole('link', {
        name: 'Recruitment'
    }).click();

    // Open Candidates
    await dashboardPage.page.getByRole('link', {
        name: 'Candidates'
    }).click();

    // Verify Candidates page
    await recruitmentPage.verifyCandidatesPage();

    await expect(recruitmentPage.addButton).toBeVisible();
    await expect(recruitmentPage.searchButton).toBeVisible();

});