import { Page, expect, Locator } from "@playwright/test";

export class MainPageBooking {
  loginOrRegisterButton: Locator;
  RoomsHeading: Locator;
  RoomsList: Locator;
  roomType: Locator;
  roomPrice: Locator;
  bookNowButton: Locator;
  contactSection: Locator;
  contactTitle: Locator;
  //contactDetails: Locator;
  ownerName: Locator;
  address: Locator;
  phone: Locator;
  email: Locator;
  contactForm: Locator;
  nameInput: Locator;
  emailInput: Locator;
  phoneInput: Locator;
  subjectInput: Locator;
  messageInput: Locator;
  submitButton: Locator;
  checkInDate: Locator;
  checkOutDate: Locator;
  checkAvailabilityButton: Locator;
  

  constructor(protected page: Page) {
    this.loginOrRegisterButton = this.page.getByRole("link", {
      name: "Admin",
      exact: true,
    });
    this.RoomsHeading = this.page.getByRole("heading", { name: "Our Rooms" });
    this.RoomsList = page.locator(".room-card");
    this.roomType = page.locator(".room-card .card-title");
    this.roomPrice = page.locator(".room-card .fw-bold.fs-5");
    this.bookNowButton = page.locator(".room-card").getByRole("link", {
      name: "Book now",
    });

    this.contactSection = page.locator(".card-body").filter({
      has: page.getByRole("heading", { name: "Contact Information" }),
    });
    this.contactTitle = this.contactSection.locator("h3.h4.mb-4");
    //this.contactDetails = this.contactSection.locator("p.mb-0");
    this.ownerName = this.contactSection.getByText("Shady Meadows B&B");
    this.address = this.contactSection.getByText(
      "Shadows valley, Newingtonfordburyshire, Dilbery, N1 1AA",
    );
    this.phone = this.contactSection.getByText("012345678901");
    this.email = this.contactSection.getByText("fake@fakeemail.com");
    //this.contactForm = this.page.getByRole("heading", { name: "Send Us a Message" });
    this.contactForm = page.locator(".card-body").filter({
      has: page.getByRole("heading", { name: "Send Us a Message" }),
    });
    //this.nameInput = this.contactForm.getByTestId("Name");
    this.nameInput = this.contactForm.getByRole("textbox", { name: "Name" });
    this.emailInput = this.contactForm.getByRole("textbox", { name: "Email" });
    this.phoneInput = this.contactForm.getByRole("textbox", { name: "Phone" });
    this.subjectInput = this.contactForm.getByRole("textbox", {
      name: "Subject",
    });
    //this.messageInput = this.contactForm.getByRole("textbox", { name: "Subject" });
    this.messageInput = this.contactForm.getByTestId("ContactDescription");

    //this.messageInput = this.contactForm.getByTestId("description");
    this.submitButton = this.contactForm.getByRole("button", {
      name: "Submit",
    });
    const dateInputs = page.locator(
      "input.react-datepicker-ignore-onclickoutside",
    );

    this.checkInDate = page.locator('input[type="text"]').first();
    this.checkOutDate = page.locator('input[type="text"]').nth(1);
      this.checkAvailabilityButton = page.getByRole('button', {name: 'Check Availability'});
  
  }

  async openMainHomePage(): Promise<void> {
    await this.page.goto("https://automationintesting.online");
    await expect(this.page).toHaveTitle(/Restful-booker-platform demo/);
  }

  async clickLoginOrRegisterButton(): Promise<void> {
    await expect(this.loginOrRegisterButton).toBeVisible();
    await this.loginOrRegisterButton.click();
    await expect(this.page).toHaveURL(/.*admin/);
  }

  async clickSubmitButton(): Promise<void> {
    await expect(this.submitButton).toBeVisible();
    await this.submitButton.click();
    //await expect(this.page).toHaveURL(/.*admin/);
  }

  private formatDate(date: Date): string {
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();

    return `${day}/${month}/${year}`;
  }
  async setTodayDate() {
    const today = this.formatDate(new Date());
    //console.log(await this.checkInDate.count());
    await this.checkInDate.click();
    await this.checkInDate.press("Control+A");
    await this.checkInDate.fill(today);
  }

  async setNextWeekDate() {
    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 7);

    await this.checkOutDate.clear();
    await this.checkOutDate.click();
    await this.checkOutDate.press("Control+A");
    await this.checkOutDate.fill(this.formatDate(nextWeek));
  }

  async setYesterdayDate() {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    await this.checkOutDate.clear();
    await this.checkOutDate.click();
    await this.checkOutDate.press("Control+A");
    await this.checkOutDate.fill(this.formatDate(yesterday));
  }

  async clickCheckAvailability() {
  await this.checkAvailabilityButton.click();
}


}
