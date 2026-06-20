import { expect } from "@playwright/test";
import { test } from "../../fixtures/base";
import { MainPageAdmin } from "../../pages/mainAdminHome.a.page";
import { MainPageBooking } from "../../pages/mainHome.page";

declare const process: any;

//test('TC-01 validate login', async ({page, adminLoginPage, }) => {
//    await adminLoginPage.openAdminHomePage();
//    await page.pause();
//})

test("TC-02 validate wrong password input", async ({
  page,
  adminLoginPage,
}) => {
  //await adminLoginPage.openAdminHomePage();
  //await MainPageAdmin.openMainAdminPage();
  const loginPage = new MainPageAdmin(page);
  await loginPage.openMainAdminPage();
  await loginPage.loginToAdminPage("admin", "wrongPassword");
  await expect(page.getByText("Invalid credentials")).toBeVisible();
  //await page.pause();
});

test("TC-01 validate login", async ({ page, adminLoginPage }) => {
  const loginPage = new MainPageAdmin(page);
  await loginPage.openMainAdminPage();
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
});

test("TC-03 validate empty login form", async ({ page }) => {
  const loginPage = new MainPageAdmin(page);
  await loginPage.openMainAdminPage();
  await loginPage.loginToAdminPage("", "");
  await expect(page.getByText("Invalid credentials")).toBeVisible();
  await page.pause();
});

test("TC-04 validate logout", async ({
  page,
  adminLoginPage,
  mainPageBooking,
}) => {
  const loginPage = new MainPageAdmin(page);
  const mainPage = new MainPageBooking(page);
  await loginPage.openMainAdminPage();
  await loginPage.loginToAdminPage(
    process.env.USER_NAME as string,
    process.env.PASSWORD as string,
  );
  await page.waitForTimeout(5000);
  await loginPage.logout();
  await page.pause();
  await expect(mainPage.loginOrRegisterButton).toBeVisible();
  //await page.pause();
});
