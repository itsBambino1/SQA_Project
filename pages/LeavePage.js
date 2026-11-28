class LeavePage {
    constructor(page) {
        this.page = page;

        // Leave List locators
        this.employeeNameField = page.getByPlaceholder('Type for hints...').first();

        // Date fields
        this.fromDateField = page.locator('.oxd-date-input input').first();
        this.toDateField = page.locator('.oxd-date-input input').last();

        // Buttons
        this.searchButton = page.getByRole('button', {
            name: 'Search'
        });

        this.resetButton = page.getByRole('button', {
            name: 'Reset'
        });

        // Messages and headings
        this.noRecordsMessage = page.getByText('No Records Found', {
            exact: true
        });

        this.leaveListHeading = page.getByRole('heading', {
            name: 'Leave List'
        });
    }

    // Verify Leave List page
    async verifyLeavePage() {
        await this.leaveListHeading.waitFor({
            state: 'visible',
            timeout: 15000
        });

        await this.employeeNameField.waitFor({
            state: 'visible',
            timeout: 15000
        });
    }

    // Search leave by employee name
    async searchLeaveByEmployee(name) {
        await this.employeeNameField.fill(name);
        await this.searchButton.click();
    }

    // Search using an invalid date range
    async searchInvalidDateRange(fromDate, toDate) {
        await this.fromDateField.fill(fromDate);
        await this.toDateField.fill(toDate);
        await this.searchButton.click();
    }

    // Search using a valid date range
    async searchDateRange(fromDate, toDate) {
        await this.fromDateField.fill(fromDate);
        await this.toDateField.fill(toDate);
        await this.searchButton.click();
    }
}

module.exports = LeavePage;