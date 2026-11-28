class LoginPage {
    constructor(page) {
        this.page = page;

        this.usernameField = page.locator('input[name="username"]');
        this.passwordField = page.locator('input[name="password"]');
        this.loginButton = page.locator('button[type="submit"]');
        this.errorMessage = page.locator('.oxd-alert-content-text');
    }

    async open() {
        // Capture browser console messages
        this.page.on('console', message => {
            console.log(
                'BROWSER CONSOLE:',
                message.type(),
                message.text()
            );
        });

        // Capture JavaScript errors
        this.page.on('pageerror', error => {
            console.log('PAGE ERROR:', error.message);
        });

        // Capture failed network requests
        this.page.on('requestfailed', request => {
            console.log('FAILED REQUEST:', request.url());
            console.log(
                'Failure reason:',
                request.failure()?.errorText
            );
        });

        // Capture unsuccessful HTTP responses
        this.page.on('response', response => {
            if (response.status() >= 400) {
                console.log(
                    'HTTP ERROR:',
                    response.status(),
                    response.url()
                );
            }
        });

        // Open OrangeHRM login page
        const response = await this.page.goto(
    '/web/index.php/auth/login',
    {
       waitUntil: 'commit',
timeout: 60000
    }
);


        // Display diagnostic information
        console.log(
            'Response status:',
            response ? response.status() : 'No response'
        );

        console.log('Current URL:', this.page.url());
        console.log('Page title:', await this.page.title());

        // Check whether JavaScript is enabled
        console.log(
            'JavaScript enabled:',
            await this.page.evaluate(
                () => typeof window !== 'undefined'
            )
        );

        // Display JavaScript files
        console.log(
            'JavaScript files:',
            await this.page.locator('script[src]').evaluateAll(
                scripts => scripts.map(script => script.src)
            )
        );

        // Check login form fields
        console.log(
            'Username field count:',
            await this.usernameField.count()
        );

        console.log(
            'Password field count:',
            await this.passwordField.count()
        );

        // Display page content
        console.log(
            'Body text:',
            await this.page.locator('body').innerText()
        );

        console.log(
            'Body HTML:',
            await this.page.locator('body').innerHTML()
        );

        // Wait for login form
        await this.usernameField.waitFor({
            state: 'visible',
            timeout: 60000
        });

        console.log('Login page loaded successfully!');
    }

    async enterUsername(username) {
        await this.usernameField.fill(username);
    }

    async enterPassword(password) {
        await this.passwordField.fill(password);
    }

    async clickLogin() {
        await this.loginButton.click();
    }

    async login(username, password) {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLogin();
    }
}

module.exports = LoginPage;