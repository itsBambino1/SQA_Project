
class AdminPage {
    constructor(page) {
        this.page = page;

        // Locators
        this.usernameField = page.locator(
            '.oxd-input-group:has(label:text-is("Username")) input'
        );

        this.userRoleDropdown = page.locator('.oxd-select-text').nth(0);
        this.statusDropdown = page.locator('.oxd-select-text').nth(1);

        this.searchButton = page.getByRole('button', {
            name: 'Search'
        });

        this.resetButton = page.getByRole('button', {
            name: 'Reset'
        });

        this.noRecordsMessage = page.locator('span.oxd-text').filter({
            hasText: /^No Records Found$/
        });

        this.systemUsersHeading = page.getByText('System Users', {
            exact: true
        });
    }

    // Wait for Admin page
    async verifyAdminPage() {
        await this.systemUsersHeading.waitFor({
            state: 'visible',
            timeout: 15000
        });

        await this.usernameField.waitFor({
            state: 'visible',
            timeout: 15000
        });
    }

    // Search username
    async searchUser(username) {
        await this.usernameField.fill(username);
        await this.searchButton.click();
    }

    // Reset search filters
    async resetSearch() {
        await this.resetButton.click();
    }

    // Select user role
    async selectRole(role) {
        await this.userRoleDropdown.click();

        await this.page.getByRole('listbox').getByText(role, {
            exact: true
        }).click();
    }

    // Select status
    async selectStatus(status) {
        await this.statusDropdown.click();

        await this.page.getByText(status, {
            exact: true
        }).click();
    }
}

module.exports = AdminPage;
