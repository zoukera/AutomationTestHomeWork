import { Page, expect, Locator } from "@playwright/test";

export class MainPageAdmin {
  loginOrRegisterButton: Locator
  loginInput: Locator;
  passwordInput: Locator;
  loginButton: Locator;
  
  constructor(protected page: Page) {
 
    this.loginOrRegisterButton = this.page.locator("#Login");
    this.loginInput = this.page.locator("#username.form-control.mt-2");
    this.passwordInput = this.page.locator("#password.form-control.mt-2");
    this.loginButton = this.page.locator('[title="Login"]');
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
} 
