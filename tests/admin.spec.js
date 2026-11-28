const { test, expect } = require('../fixtures/testFixtures');

// Helper function: Login and open Admin module
async function openAdminModule(loginPage, dashboardPage) {

    await loginPage.open();
    await loginPage.login('Admin', 'admin123');

    // Wait for Dashboard before navigating
    await dashboardPage.verifyDashboard();

    await dashboardPage.navigateToAdmin();

    // Wait until Admin page opens
    await dashboardPage.page.waitForURL(/admin\/viewSystemUsers/);

}

// TC_04: Open Admin module
test('TC_04 - Open Admin module', async ({ loginPage, dashboardPage, adminPage }) => {

    await openAdminModule(loginPage, dashboardPage);

    await expect(adminPage.usernameField).toBeVisible();
    await expect(dashboardPage.page.getByText('System Users')).toBeVisible();

});

// TC_05: Search existing username
test('TC_05 - Search existing username', async ({ loginPage, dashboardPage, adminPage }) => {

    await openAdminModule(loginPage, dashboardPage);

    await adminPage.searchUser('Admin');

    await expect(
        dashboardPage.page.getByRole('cell', { name: 'Admin', exact: true }).first()
    ).toBeVisible();

});

// TC_06: Search username with no match
test('TC_06 - Search username with no match', async ({ loginPage, dashboardPage, adminPage }) => {

    await openAdminModule(loginPage, dashboardPage);

    await adminPage.searchUser('no_such_user_98765');

    await expect(adminPage.noRecordsMessage).toBeVisible();

});

// TC_07: Reset Admin search
test('TC_07 - Reset Admin search', async ({ loginPage, dashboardPage, adminPage }) => {

    await openAdminModule(loginPage, dashboardPage);

    await adminPage.searchUser('Admin');
    await adminPage.resetSearch();

    await expect(adminPage.usernameField).toHaveValue('');

});

// TC_08: Search with invalid username and valid role
test('TC_08 - Search with invalid username and valid role', async ({ loginPage, dashboardPage, adminPage }) => {

    await openAdminModule(loginPage, dashboardPage);

    await adminPage.usernameField.fill('no_such_user_98765');
    await adminPage.selectRole('Admin');
    await adminPage.searchButton.click();

    await expect(adminPage.noRecordsMessage).toBeVisible();

});