import { expect } from "@playwright/test";
import { test } from "../../fixtures/base";
import { MainPageBooking } from "../../pages/mainHome.page";
import { ReservationPage } from "../../pages/reservationHome.page";
import { debugPause } from "../../helpers/debugs";

test("TC-09 Full correct booking proccess with valida data", async ({
  page,
  mainPageBooking,
}) => {
  const mainPage = new MainPageBooking(page);
  await mainPage.openMainHomePage();
  await expect(mainPage.RoomsHeading).toBeVisible();
  //await debugPause(page);
  console.log(await page.locator('input[type="text"]').count());
  const inputs = page.locator('input[type="text"]');
  console.log(await inputs.first().inputValue());
  console.log(await inputs.nth(1).inputValue());
  console.log(await page.getByText("Check In").count());
  await mainPage.setTodayDate();
  await mainPage.setNextWeekDate();
  await page.pause();
  await expect(mainPage.checkAvailabilityButton).toBeVisible();
  await page.pause();
  await mainPage.checkAvailabilityButton.click();
  console.log(await page.locator(".room-card").count());
  await expect(mainPage.RoomsList.first()).toBeVisible();
  await expect(mainPage.roomType.first()).toBeVisible();
  await expect(mainPage.bookNowButton.first()).toBeVisible();
  await page.pause();
  await mainPage.bookNowButton.first().click();
  const reservationPage = new ReservationPage(page);
  await expect(reservationPage.reserveNowButton).toBeVisible();
  await reservationPage.reserveNowButton.click();
  await expect(reservationPage.firstNameInput).toBeVisible();
  await reservationPage.firstNameInput.fill("Anna");
  await reservationPage.lastNameInput.fill("Nowak");
  await reservationPage.emailInput.fill("anna@wp.pl");
  await reservationPage.phoneInput.fill("123456789011");
  await expect(reservationPage.reserveNowButton).toBeVisible();
  await reservationPage.reserveNowButton.click();
  await page.pause();
  await expect(page.getByText("Booking Confirmed")).toBeVisible();
});

test("TC-10 Booking proccess with no data input", async ({
  page,
  mainPageBooking,
}) => {
  const mainPage = new MainPageBooking(page);
  await mainPage.openMainHomePage();
  await expect(mainPage.RoomsHeading).toBeVisible();
  await mainPage.setTodayDate();
  await mainPage.setNextWeekDate();
  await expect(mainPage.checkAvailabilityButton).toBeVisible();
  await mainPage.checkAvailabilityButton.click();
  await expect(mainPage.RoomsList.first()).toBeVisible();
  await expect(mainPage.roomType.first()).toBeVisible();
  await expect(mainPage.bookNowButton.first()).toBeVisible();
  await page.pause();
  await mainPage.bookNowButton.first().click();
  const reservationPage = new ReservationPage(page);
  await expect(reservationPage.reserveNowButton).toBeVisible();
  await reservationPage.reserveNowButton.click();
  await expect(reservationPage.firstNameInput).toBeVisible();
  await reservationPage.firstNameInput.fill("");
  await reservationPage.lastNameInput.fill("");
  await reservationPage.emailInput.fill("");
  await reservationPage.phoneInput.fill("");
  await expect(reservationPage.reserveNowButton).toBeVisible();
  await reservationPage.reserveNowButton.click();
  await page.pause();
  await expect(page.getByRole("alert")).toBeVisible();
});

test("TC-11 Booking proccess incorrect email input", async ({
  page,
  mainPageBooking,
}) => {
  const mainPage = new MainPageBooking(page);
  await mainPage.openMainHomePage();
  await expect(mainPage.RoomsHeading).toBeVisible();
  await mainPage.setTodayDate();
  await mainPage.setNextWeekDate();
  await expect(mainPage.checkAvailabilityButton).toBeVisible();
  await mainPage.checkAvailabilityButton.click();
  await expect(mainPage.RoomsList.first()).toBeVisible();
  await expect(mainPage.roomType.first()).toBeVisible();
  await expect(mainPage.bookNowButton.first()).toBeVisible();
  await page.pause();
  await mainPage.bookNowButton.first().click();
  const reservationPage = new ReservationPage(page);
  await expect(reservationPage.reserveNowButton).toBeVisible();
  await reservationPage.reserveNowButton.click();
  await expect(reservationPage.firstNameInput).toBeVisible();
  await reservationPage.firstNameInput.fill("Anna");
  await reservationPage.lastNameInput.fill("Nowak");
  await reservationPage.emailInput.fill("anna");
  await reservationPage.phoneInput.fill("123456789011");
  await expect(reservationPage.reserveNowButton).toBeVisible();
  await reservationPage.reserveNowButton.click();
  await page.pause();
  await expect(page.getByRole("alert")).toBeVisible();
  await expect(page.getByText("must be a well-formed email address")).toBeVisible();
});

test("TC-13 Booking process of already booked room", async ({
  page,
  mainPageBooking,
}) => {

 const mainPage = new MainPageBooking(page);
  await mainPage.openMainHomePage();
  await expect(mainPage.RoomsHeading).toBeVisible();
  await mainPage.setTodayDate();
  await mainPage.setNextWeekDate();
  await expect(mainPage.checkAvailabilityButton).toBeVisible();
  await page.pause();
  await mainPage.checkAvailabilityButton.click();
  await expect(mainPage.RoomsList.first()).toBeVisible();
  await expect(mainPage.roomType.first()).toBeVisible();
  await expect(mainPage.bookNowButton.first()).toBeVisible();
  await page.waitForTimeout(3000);
  const bookedRoomType = await mainPage.roomType.first().textContent(); 
console.log(bookedRoomType);
  await mainPage.bookNowButton.first().click();
  const reservationPage = new ReservationPage(page);
  await expect(reservationPage.reserveNowButton).toBeVisible();
  await reservationPage.reserveNowButton.click();
  await expect(reservationPage.firstNameInput).toBeVisible();
  await reservationPage.firstNameInput.fill("Anna");
  await reservationPage.lastNameInput.fill("Nowak");
  await reservationPage.emailInput.fill("anna@wp.pl");
  await reservationPage.phoneInput.fill("123456789011");
  await expect(reservationPage.reserveNowButton).toBeVisible();
  await reservationPage.reserveNowButton.click();
  await page.pause();
  await expect(page.getByText("Booking Confirmed")).toBeVisible();
  await expect(reservationPage.returnHomeButton).toBeVisible();
await reservationPage.clickReturnHome();
await expect(mainPage.checkInDate).toBeVisible
  await mainPage.setTodayDate();
  await mainPage.setNextWeekDate();
  await expect(mainPage.checkAvailabilityButton).toBeVisible();
  await page.waitForTimeout(3000);
  await mainPage.checkAvailabilityButton.click();
  await expect(page.getByText(bookedRoomType!)).toHaveCount(0);
    //// ten test wydaje się nie być stabilny ze względu na częsty reset danych na stronie lub nie rozumiem jak go napisać
});

test("TC-12 Booking with backdated checkout date", async ({
  page,
  mainPageBooking,
}) => {
  const mainPage = new MainPageBooking(page);
  await mainPage.openMainHomePage();
  await expect(mainPage.RoomsHeading).toBeVisible();
  await mainPage.setTodayDate();
  await mainPage.setYesterdayDate();
  await expect(mainPage.checkAvailabilityButton).toBeVisible();
  await mainPage.checkAvailabilityButton.click();
  await page.pause();
  await expect(mainPage.RoomsList.first()).toBeVisible();
  await expect(mainPage.roomType.first()).toBeVisible();
  await expect(mainPage.bookNowButton.first()).toBeVisible();
  await page.pause();
  await mainPage.bookNowButton.first().click();
  const reservationPage = new ReservationPage(page);
  await expect(reservationPage.reserveNowButton).toBeVisible();
  await reservationPage.reserveNowButton.click();
  await expect(reservationPage.firstNameInput).toBeVisible();
  await reservationPage.firstNameInput.fill("Anna");
  await reservationPage.lastNameInput.fill("Nowak");
  await reservationPage.emailInput.fill("anna@wp.pl");
  await reservationPage.phoneInput.fill("123456789011");
  await expect(reservationPage.reserveNowButton).toBeVisible();
  await reservationPage.reserveNowButton.click();
  await page.pause();
  await expect(page.getByRole("alert")).toBeVisible();
  await expect(page.getByText("This page couldn’t load")).toBeVisible();

})


test("TC-14 Booking proccess ending with cancel", async ({
  page,
  mainPageBooking,
}) => {
  const mainPage = new MainPageBooking(page);
  await mainPage.openMainHomePage();
  await expect(mainPage.RoomsHeading).toBeVisible();
  await mainPage.setTodayDate();
  await mainPage.setNextWeekDate();
  await expect(mainPage.checkAvailabilityButton).toBeVisible();
  await mainPage.checkAvailabilityButton.click();
  await expect(mainPage.RoomsList.first()).toBeVisible();
  await expect(mainPage.roomType.first()).toBeVisible();
  await expect(mainPage.bookNowButton.first()).toBeVisible();
  await page.pause();
  await mainPage.bookNowButton.first().click();
  const reservationPage = new ReservationPage(page);
  await expect(reservationPage.reserveNowButton).toBeVisible();
  await reservationPage.reserveNowButton.click();
  await expect(reservationPage.firstNameInput).toBeVisible();
  await reservationPage.firstNameInput.fill("Anna");
  await reservationPage.lastNameInput.fill("Nowak");
  await page.pause();
  await expect(reservationPage.cancelButton).toBeVisible();
  await reservationPage.cancelButton.click();
  await page.pause();
  await expect(reservationPage.firstNameInput).not.toBeVisible();
});