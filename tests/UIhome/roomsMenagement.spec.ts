import { expect } from "@playwright/test";
import { test } from "../../fixtures/base";
import { MainPageAdmin } from "../../pages/mainAdminHome.a.page";
import { AdminRoomsHomePage } from "../../pages/adminRoomsHome.page";
import process from "process";

test("TC-05 add new room with valid details", async ({
  page,
  adminLoginPage,
}) => {
  const adminRoomsPage = new AdminRoomsHomePage(page);
  const loginPage = new MainPageAdmin(page);
  await loginPage.openMainAdminPage();
  await loginPage.loginToAdminPage(
    process.env.USER_NAME as string,
    process.env.PASSWORD as string,
  );
  await page.pause();
  await expect(adminRoomsPage.findEmptyRow).toBeVisible;
  console.log(page.url());
  await expect(page.getByTestId("roomName")).toBeVisible();
  await expect(adminRoomsPage.addRoomDetails).toBeVisible;
  await expect(adminRoomsPage.addRoomNumber).toBeVisible();
  await adminRoomsPage.addRoomNumber.fill("333");
  await page.pause();
  await adminRoomsPage.addPrice.fill("250");
  await page.pause();
  await adminRoomsPage.addRoomType.selectOption({ label: "Double" });
  await adminRoomsPage.addAccessibility.selectOption({ label: "true" });
  await adminRoomsPage.wifiCheckbox.check();
  await expect(adminRoomsPage.wifiCheckbox).toBeChecked();
  await adminRoomsPage.createRoom();
});

test("TC-06 add room with no name(room number)", async ({
  page,
  adminLoginPage,
}) => {
  const adminRoomsPage = new AdminRoomsHomePage(page);
  const loginPage = new MainPageAdmin(page);
  await loginPage.openMainAdminPage();
  await loginPage.loginToAdminPage(
    process.env.USER_NAME as string,
    process.env.PASSWORD as string,
  );
  await page.pause();
  await expect(adminRoomsPage.findEmptyRow).toBeVisible;
  await expect(page.getByTestId("roomName")).toBeVisible();
  await expect(adminRoomsPage.addRoomDetails).toBeVisible;
  await expect(adminRoomsPage.addRoomNumber).toBeVisible();
  await adminRoomsPage.addRoomNumber.fill("");
  await page.pause();
  await adminRoomsPage.addPrice.fill("250");
  await page.pause();
  await adminRoomsPage.addRoomType.selectOption({ label: "Double" });
  await adminRoomsPage.addAccessibility.selectOption({ label: "true" });
  await adminRoomsPage.wifiCheckbox.check();
  await expect(adminRoomsPage.wifiCheckbox).toBeChecked();
  await adminRoomsPage.createRoom();
  await expect(page.getByRole("alert")).toBeVisible();
});

test("TC-07 delete room from the list", async ({ page, adminLoginPage }) => {
  const adminRoomsPage = new AdminRoomsHomePage(page);
  const loginPage = new MainPageAdmin(page);
  await loginPage.openMainAdminPage();
  await loginPage.loginToAdminPage(
    process.env.USER_NAME as string,
    process.env.PASSWORD as string,
  );
  await page.pause();

  await expect(adminRoomsPage.findEmptyRow).toBeVisible;
  await expect(adminRoomsPage.rooms.last()).toBeVisible();

  const firstRoom = adminRoomsPage.rooms.first();
  const deleteBtn = firstRoom.locator(".roomDelete");
  await deleteBtn.click({ force: true });
  await page.pause();
});

test("TC-08 edit existing room", async ({ page, adminLoginPage }) => {
  const adminRoomsPage = new AdminRoomsHomePage(page);
  const loginPage = new MainPageAdmin(page);
  await loginPage.openMainAdminPage();
  await loginPage.loginToAdminPage(
    process.env.USER_NAME as string,
    process.env.PASSWORD as string,
  );
  await page.pause();

  await expect(adminRoomsPage.findEmptyRow).toBeVisible;
  await expect(adminRoomsPage.rooms.last()).toBeVisible();

  const firstRoom = adminRoomsPage.rooms.first();
  await firstRoom.click();

  await page.pause();

  await expect(page).toHaveURL(/\/admin\/room\/\d+/);
  await adminRoomsPage.editButton.click();
  await expect(adminRoomsPage.updatePrice).toBeVisible;
  await page.pause();

  const input = page.locator('#roomPrice');

await input.click();
await input.press('Control+A');
await input.type('334');

await adminRoomsPage.saveUpdateButton.click();
await expect(page).toHaveURL(/\/admin\/room\/\d+/);
//await expect(adminRoomsPage).tobevisible();
await expect(page.getByText('334')).toBeVisible();
});