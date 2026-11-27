
class LoginPage {
    constructor(page) {
        this.page = page;

        // Locators
        this.usernameField = page.locator('input[name="username"]');
        this.passwordField = page.locator('input[name="password"]');
        this.loginButton = page.locator('button[type="submit"]');
        this.errorMessage = page.locator('.oxd-alert-content-text');
    }

    // Navigate to login page
    async open() {
        await this.page.goto('/web/index.php/auth/login');
    }

    // Enter username
    async enterUsername(username) {
        await this.usernameField.fill(username);
    }

    // Enter password
    async enterPassword(password) {
        await this.passwordField.fill(password);
    }

    // Click login button
    async clickLogin() {
        await this.loginButton.click();
    }

    // Perform login
    async login(username, password) {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLogin();
    }
}

module.exports = LoginPage;
