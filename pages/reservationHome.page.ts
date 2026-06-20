import { Page, expect, Locator } from "@playwright/test";

export class ReservationPage {

  reserveNowButton: Locator;
  firstNameInput: Locator;
  lastNameInput: Locator;
  emailInput: Locator;
  phoneInput: Locator;
  finalBookButton: Locator;
  confirmationMessage: Locator;
  cancelButton: Locator;
  returnHomeButton: Locator;

  constructor(page: Page) {

    this.reserveNowButton = page.getByRole('button', { name: 'Reserve Now' });

    this.firstNameInput = page.locator(
      'input[name="firstname"], input[name="firstName"]',
    );
    this.lastNameInput = page.locator(
      'input[name="lastname"], input[name="lastName"]',
    );
    this.emailInput = page.locator('input[name="email"]');
    this.phoneInput = page.locator('input[name="phone"]');
    this.finalBookButton = page.locator(
      'button[type="submit"], button:has-text("Book")',
    );
    this.confirmationMessage = page.locator(
      ".reservation-confirmation, .confirmation, text=Thank you",
    );
    this.cancelButton = page.getByRole('button', { name: 'Cancel' });
    this.returnHomeButton = page.getByRole('link', {name: 'Return home' });
  }
  async clickReturnHome() {
  await this.returnHomeButton.click();
}
}
