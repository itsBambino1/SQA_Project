class PIMPage {
    constructor(page) {
        this.page = page;

        this.employeeNameField = page.getByPlaceholder('Type for hints...').first();

        this.searchButton = page.getByRole('button', {
            name: 'Search'
        });

        this.addEmployeeButton = page.getByRole('button', {
            name: 'Add'
        });

        this.firstNameField = page.getByPlaceholder('First Name');
        this.middleNameField = page.getByPlaceholder('Middle Name');
        this.lastNameField = page.getByPlaceholder('Last Name');

        this.saveButton = page.getByRole('button', {
            name: 'Save'
        });

        this.employeeListHeading = page.getByRole('heading', {
            name: 'Employee Information'
        });

        this.requiredError = page.getByText('Required', {
            exact: true
        });
    }

    async verifyEmployeeList() {
        await this.employeeNameField.waitFor({
            state: 'visible'
        });
    }

    async searchEmployee(name) {
        await this.employeeNameField.fill(name);
        await this.searchButton.click();
    }

    async openAddEmployee() {
        await this.addEmployeeButton.click();
    }

   async addEmployee(firstName, lastName) {
    await this.firstNameField.fill(firstName);
    await this.lastNameField.fill(lastName);

    await this.saveButton.click();

    await this.page.waitForURL(
        /pim\/viewPersonalDetails\/empNumber\/\d+/,
        { timeout: 30000 }
    );
}

    async saveEmployee() {
        await this.saveButton.click();
    }
}

module.exports = PIMPage;