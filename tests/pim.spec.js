
const { test, expect } = require('../fixtures/testFixtures');

// Helper: Login and open PIM module
async function openPIMModule(loginPage, dashboardPage) {

    await loginPage.open();
    await loginPage.login('Admin', 'admin123');

    await dashboardPage.verifyDashboard();
    await dashboardPage.navigateToPIM();

    await dashboardPage.page.waitForURL(/pim\/viewEmployeeList/);
}

// TC_09: Open PIM module
test('TC_09 - Open PIM module', async ({ loginPage, dashboardPage, pimPage }) => {

    await openPIMModule(loginPage, dashboardPage);

    await expect(pimPage.employeeNameField).toBeVisible();
    await expect(pimPage.addEmployeeButton).toBeVisible();

});

// TC_10: Search existing employee
test('TC_10 - Search existing employee', async ({ loginPage, dashboardPage, pimPage }) => {

    await openPIMModule(loginPage, dashboardPage);

    await pimPage.searchEmployee('Linda Anderson');

    await expect(
        dashboardPage.page.getByRole('table')
    ).toBeVisible();

});

// TC_11: Search employee with no match
test('TC_11 - Search employee with no match', async ({ loginPage, dashboardPage, pimPage }) => {

    await openPIMModule(loginPage, dashboardPage);

    await pimPage.searchEmployee('ZZ_NoEmployee_98765');

    await expect(
        dashboardPage.page.locator('span.oxd-text').filter({
            hasText: /^No Records Found$/
        })
    ).toBeVisible();

});

// TC_12: Open Add Employee form
test('TC_12 - Open Add Employee form', async ({ loginPage, dashboardPage, pimPage }) => {

    await openPIMModule(loginPage, dashboardPage);

    await pimPage.openAddEmployee();

    await expect(pimPage.firstNameField).toBeVisible();
    await expect(pimPage.lastNameField).toBeVisible();

});

// TC_13: Add employee with valid details
test('TC_13 - Add employee with valid details', async ({ loginPage, dashboardPage, pimPage }) => {

    await openPIMModule(loginPage, dashboardPage);

    await pimPage.openAddEmployee();

    const uniqueLastName = `Test${Date.now()}`;

    await pimPage.addEmployee('SQA', uniqueLastName);

    await expect(dashboardPage.page).toHaveURL(
    /pim\/viewPersonalDetails\/empNumber\/\d+/
);

});

// TC_14: Add employee with missing first name
test('TC_14 - Add employee with missing first name', async ({ loginPage, dashboardPage, pimPage }) => {

    await openPIMModule(loginPage, dashboardPage);

    await pimPage.openAddEmployee();

    await pimPage.lastNameField.fill('TestUser');
    await pimPage.saveEmployee();

    await expect(pimPage.requiredError.first()).toBeVisible();

});

// TC_15: Add employee with missing last name
test('TC_15 - Add employee with missing last name', async ({ loginPage, dashboardPage, pimPage }) => {

    await openPIMModule(loginPage, dashboardPage);

    await pimPage.openAddEmployee();

    await pimPage.firstNameField.fill('SQA');
    await pimPage.saveEmployee();

    await expect(pimPage.requiredError.first()).toBeVisible();

});

// TC_16: Add employee with both names empty
test('TC_16 - Add employee with both names empty', async ({ loginPage, dashboardPage, pimPage }) => {

    await openPIMModule(loginPage, dashboardPage);

    await pimPage.openAddEmployee();

    await pimPage.saveEmployee();

    await expect(pimPage.requiredError).toHaveCount(2);

});

// TC_22: First name minimum length
test('TC_22 - First name minimum length', async ({ loginPage, dashboardPage, pimPage }) => {

    await openPIMModule(loginPage, dashboardPage);

    await pimPage.openAddEmployee();

    await pimPage.firstNameField.fill('A');

    await expect(pimPage.firstNameField).toHaveValue('A');

});

// TC_23: First name maximum length
test('TC_23 - First name maximum length', async ({ loginPage, dashboardPage, pimPage }) => {

    await openPIMModule(loginPage, dashboardPage);

    await pimPage.openAddEmployee();

    const maxLength = await pimPage.firstNameField.getAttribute('maxlength');

    console.log('First Name maxlength:', maxLength);

    if (maxLength !== null) {

        const maximumName = 'A'.repeat(Number(maxLength));

        await pimPage.firstNameField.fill(maximumName);

        await expect(pimPage.firstNameField).toHaveValue(maximumName);

    } else {

        const longName = 'A'.repeat(100);

        await pimPage.firstNameField.fill(longName);

        const actualValue = await pimPage.firstNameField.inputValue();

        console.log('Entered characters:', actualValue.length);

        await expect(pimPage.firstNameField).toHaveValue(longName);
    }

});
