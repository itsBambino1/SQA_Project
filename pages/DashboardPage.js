
class DashboardPage {
    constructor(page) {
        this.page = page;

        this.dashboardHeading = page.getByRole('heading', {
            name: 'Dashboard'
        });

        this.profileMenu = page.locator('.oxd-userdropdown-tab');
        this.logoutOption = page.getByText('Logout', { exact: true });
        this.adminMenu = page.getByRole('link', { name: 'Admin' });
        this.pimMenu = page.getByRole('link', { name: 'PIM' });
        this.leaveMenu = page.getByRole('link', { name: 'Leave' });
    }

    async verifyDashboard() {
        await this.dashboardHeading.waitFor({ state: 'visible' });
    }

    async openProfileMenu() {
        await this.profileMenu.click();
    }

    async logout() {
        await this.openProfileMenu();
        await this.logoutOption.click();
    }

    async navigateToAdmin() {
        await this.adminMenu.click();
    }

    async navigateToPIM() {
        await this.pimMenu.click();
    }

    async navigateToLeave() {
        await this.leaveMenu.click();
    }
}

module.exports = DashboardPage;
