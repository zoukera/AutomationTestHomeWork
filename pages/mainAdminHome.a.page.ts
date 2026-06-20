import { Page, expect, Locator } from "@playwright/test";

export class MainPageAdmin {
  
  loginOrRegisterButton: Locator
  loginInput: Locator;
  passwordInput: Locator;
  loginButton: Locator;
  logoutLink: Locator;
  
  constructor(protected page: Page) {
    this.loginOrRegisterButton = this.page.locator("#Login");
    this.loginInput = this.page.locator("#username.form-control.mt-2");
    this.passwordInput = this.page.locator("#password.form-control.mt-2");
    this.loginButton = this.page.locator('[title="Login"]');
    this.logoutLink = this.page.locator('[title="Logout"]');
  }

 
  async openMainAdminPage(): Promise<void> {
    await this.page.goto("https://automationintesting.online/admin");
    await expect(this.page).toHaveTitle(
      /Restful-booker-platform demo/
    );
  }
  
  async clickLoginOrRegisterButton(): Promise<void> {
    await expect(this.loginOrRegisterButton).toBeVisible();
    await this.loginOrRegisterButton.click();
    await expect(this.page).toHaveURL(/.*admin/);
  }

  async loginToAdminPage(userName: string, password: string): Promise<void> {
    await this.loginInput.fill(userName);
    await this.passwordInput.fill(password);
    await this.page.getByRole("button", { name: "Login" }).click();
    //await this.clickLoginOrRegisterButton();
    //await this.loginButton.click();
    //await expect(this.page).toHaveURL(/.*admin/);
  }

  async logout() {
    this.logoutLink = this.page
    .locator('.btn.btn-outline-danger.my-2.my-sm-0')
    .filter({ hasText: 'Logout' });
    await this.logoutLink.click();
}
} 