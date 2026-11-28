const { test, expect } = require('../fixtures/testFixtures');
const { loginAsAdmin } = require('../utils/helpers');

test('TC_20 - Open Recruitment Candidates module', async ({
    loginPage,
    dashboardPage,
    recruitmentPage
}) => {

    // Login and verify Dashboard
    await loginAsAdmin(loginPage, dashboardPage);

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