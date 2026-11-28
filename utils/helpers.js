// Reusable login function
async function loginAsAdmin(loginPage, dashboardPage) {
    await loginPage.open();
    await loginPage.login('Admin', 'admin123');
    await dashboardPage.verifyDashboard();
}

// Open Admin module
async function openAdminModule(loginPage, dashboardPage) {
    await loginAsAdmin(loginPage, dashboardPage);

    await dashboardPage.navigateToAdmin();

    await dashboardPage.page.waitForURL(/admin\/viewSystemUsers/);
}

// Open PIM module
async function openPIMModule(loginPage, dashboardPage) {
    await loginAsAdmin(loginPage, dashboardPage);

    await dashboardPage.navigateToPIM();

    await dashboardPage.page.waitForURL(/pim\/viewEmployeeList/);
}

// Open Leave module
async function openLeaveModule(loginPage, dashboardPage) {
    await loginAsAdmin(loginPage, dashboardPage);

    await dashboardPage.navigateToLeave();

    await dashboardPage.page.waitForURL(/leave\/viewLeaveList/);
}

module.exports = {
    loginAsAdmin,
    openAdminModule,
    openPIMModule,
    openLeaveModule
};