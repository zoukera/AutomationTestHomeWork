import { Page, expect, Locator } from "@playwright/test";

export class AdminLoginPage {
  loginInput: Locator;
  passwordInput: Locator;
  loginButton: Locator;
  successLogin: Locator;
  logoutLink: Locator;
  

  async openAdminHomePage(): Promise<void> {
    await this.page.goto("https://automationintesting.online/admin");
    await expect(this.page).toHaveTitle(/Restful-booker-platform demo/);
  }

  // async clickLoginOrRegisterButton(): Promise<void> {
  //   await expect(this.loginOrRegisterButton).toBeVisible();
  //   await this.loginOrRegisterButton.click();
  //   await expect(this.page).toHaveURL(/.*admin/);
  // }

  constructor(protected page: Page) {
    //this.loginOrRegisterButton = this.page.locator("#customer_menu_top");
    this.loginInput = this.page.locator("#username.form-control.mt-2");
    this.passwordInput = this.page.locator("#password.form-control.mt-2");
    this.loginButton = this.page.locator('[title="Login"]');
    this.successLogin = this.page.locator("a.navbar-brand", {
      hasText: "Restful Booker Platform Demo",
    });
    this.logoutLink = this.page
      .locator(".btn.btn-outline-danger.my-2.my-sm-0")
      .filter({ hasText: "Logout" });
  }

  async fillLoginInputs(userName: string, password: string): Promise<void> {
    await expect(this.loginInput).toBeVisible();
    await this.loginInput.fill(userName);
    await expect(this.passwordInput).toBeVisible();
    await this.passwordInput.fill(password);
  }

  async clickLoginButton(): Promise<void> {
    await expect(this.loginButton).toBeVisible();
    await this.loginButton.click();
  }

  async verifyCorrectLogin(): Promise<void> {
    await expect(this.successLogin).toBeVisible();
    await expect(this.logoutLink).toBeAttached();
  }
}
