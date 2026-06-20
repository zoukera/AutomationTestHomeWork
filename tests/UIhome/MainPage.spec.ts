import { expect } from "@playwright/test";
import { test } from "../../fixtures/base";
import { MainPageBooking } from "../../pages/mainHome.page";

test("TC-20 validate rooms list", async ({ page, mainPageBooking }) => {
  const mainPage = new MainPageBooking(page);
  await mainPage.openMainHomePage();
  await expect(mainPage.RoomsHeading).toBeVisible();
  await page.pause();
  await expect(mainPage.RoomsList.first()).toBeVisible();
  await expect(mainPage.roomType.first()).toBeVisible();
  await expect(mainPage.roomPrice.first()).toBeVisible();
  await expect(mainPage.bookNowButton.first()).toBeVisible();
  await page.pause();
});

test("TC-21 validate contact information", async ({ page, mainPageBooking }) => {
    const mainPage = new MainPageBooking(page);
    await mainPage.openMainHomePage();
    await expect(mainPage.contactSection).toBeVisible();
    await expect(mainPage.contactTitle).toBeVisible();
    //await expect(mainPage.contactDetails).toBeVisible();
    await expect(mainPage.ownerName).toBeVisible();
    await expect(mainPage.address).toBeVisible();
    await expect(mainPage.phone).toBeVisible();
    await expect(mainPage.email).toBeVisible();
    await page.pause();
});

test("TC-22 validate admin login visibility with redirect", async ({ page, mainPageBooking }) => {
    const mainPage = new MainPageBooking(page);
    await mainPage.openMainHomePage();
    await expect(mainPage.loginOrRegisterButton).toBeVisible();
    await mainPage.clickLoginOrRegisterButton();
    await page.pause();
});