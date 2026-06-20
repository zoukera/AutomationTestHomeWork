import { expect } from "@playwright/test";
import { test } from "../../fixtures/base";
import { MainPageBooking } from "../../pages/mainHome.page";
import { MainPageAdmin } from "../../pages/mainAdminHome.a.page";
import process from "process";


test("TC-15 validate contact form submission", async ({
  page,
  mainPageBooking,
}) => {
  const mainPage = new MainPageBooking(page);
  await mainPage.openMainHomePage();
  await expect(mainPage.contactForm).toBeVisible();
  await mainPage.nameInput.fill("Anna Nowak");
  await mainPage.emailInput.fill("anna.nowak@example.com");
  await mainPage.phoneInput.fill("123456789000");
  await mainPage.subjectInput.fill("Test Subject");
  //console.log(await mainPage.messageInput.count());
  await mainPage.messageInput.fill(
    "Test Message - I would like to inquire about your services.",
  );
  await page.waitForTimeout(5000);
  await mainPage.clickSubmitButton();
  await expect(
    page.getByText("Thanks for getting in touch Anna Nowak!"),
  ).toBeVisible();
  await expect(mainPage.contactForm).not.toBeVisible();
});

test("TC-16 validate contact form submission with empty fields", async ({
  page,
  mainPageBooking,
}) => {
  const mainPage = new MainPageBooking(page);
  await mainPage.openMainHomePage();
  await expect(mainPage.contactForm).toBeVisible();
  await mainPage.clickSubmitButton();
  await expect(page.getByRole("alert")).toBeVisible();
});

test("TC-17 validate contact form submission with invalid email", async ({
  page,
  mainPageBooking,
}) => {
  const mainPage = new MainPageBooking(page);
  await mainPage.openMainHomePage();
  await expect(mainPage.contactForm).toBeVisible();
  await mainPage.nameInput.fill("Anna Nowak");
  await mainPage.emailInput.fill("email@"); // Invalid email format
  await mainPage.phoneInput.fill("123456789000");
  await mainPage.subjectInput.fill("Test Subject");
  await mainPage.messageInput.fill(
    "Test Message - I would like to inquire about your services.",
  );
  await mainPage.clickSubmitButton();
  await expect(page.getByRole("alert")).toBeVisible();
  //await expect(page.getByRole('alert')).toHaveText("Please must be a well-formed email address");
  //await expect(page.getByText("Please must be a well-formed email address")).toBeVisible();
});

test("TC-18 validate contact form submission with too short message", async ({
  page,
  mainPageBooking,
}) => {
  const mainPage = new MainPageBooking(page);
  await mainPage.openMainHomePage();
  await expect(mainPage.contactForm).toBeVisible();
  await mainPage.nameInput.fill("Anna Nowak");
  await mainPage.emailInput.fill("anna.nowak@example.com");
  await mainPage.phoneInput.fill("123456789000");
  await mainPage.subjectInput.fill("Test Subject");
  await mainPage.messageInput.fill("Short"); // Too short message
  await mainPage.clickSubmitButton();
  await expect(page.getByRole("alert")).toBeVisible();
  //await expect(page.getByText("Message must be between 20 and 2000 characters.")).toBeVisible();
});

test("TC-19 validate contact form submission and check message as admin", async ({
  page,
  mainPageBooking,
}) => {
  const mainPage = new MainPageBooking(page);
  const loginPage = new MainPageAdmin(page);
  await mainPage.openMainHomePage();
  await expect(mainPage.contactForm).toBeVisible();
  await mainPage.nameInput.fill("Anna Nowak");
  await mainPage.emailInput.fill("anna.nowak@example.com");
  await mainPage.phoneInput.fill("123456789000");
  await mainPage.subjectInput.fill("Test Subject");
  await mainPage.messageInput.fill(
    "Test Message - I would like to inquire about your services.",
  );
  await mainPage.clickSubmitButton();
  await expect(page.getByRole("alert")).toBeVisible();
  await expect(page.getByText("Thanks for getting in touch Anna Nowak!")).toBeVisible();
  //await loginPage.openMainAdminPage();
  await mainPage.clickLoginOrRegisterButton();
  await loginPage.loginToAdminPage(
    process.env.USER_NAME as string,
    process.env.PASSWORD as string,
  );
  const responsePromise = page.waitForResponse(
    (response) =>
      response.url() === "https://automationintesting.online/admin/rooms" &&
      response.status() === 200 &&
      response.request().method() === "GET",
  );
  await responsePromise;
  await page.waitForURL("**/admin/rooms");
  await page.goto("https://automationintesting.online/admin/message");
    await expect(page.locator('text=Anna Nowak').first()).toBeVisible();
    await expect(page.locator('text=Test Subject').first()).toBeVisible();
    await page.pause();
});
