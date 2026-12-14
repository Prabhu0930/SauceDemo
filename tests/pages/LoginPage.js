class LoginPage {

    constructor(page) {

        this.page = page;

        // Locators
        this.username = page.locator('#user-name');
        this.password = page.locator('#password');
        this.loginButton = page.locator('#login-button');

    }

    // Methods
    async login(username, password) {

        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();

    }

}

module.exports = { LoginPage };