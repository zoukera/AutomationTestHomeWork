import { Page, expect, Locator } from "@playwright/test";

export class AdminRoomsHomePage {
  
  findEmptyRow: Locator
  addRoomNumber: Locator
  addRoomType: Locator;
  addAccessibility: Locator;
  addPrice: Locator;
  addRoomDetails: Locator;
  createRoomButton: Locator;
  deleteButton: Locator;
  viewRoom: Locator;
  editButton: Locator;
  updatePrice: Locator;     
  updatedPriceVisible: Locator;
  wifiCheckbox = Locator;
  roomRows: Locator;
  rooms: Locator;
  saveUpdateButton;

  constructor(protected page: Page) {
    this.findEmptyRow = this.page.locator(".row.room-form.mt-2");
    this.addRoomNumber = page.getByTestId('roomName');
    this.addRoomType = page.locator('#type');
    this.addAccessibility = page.locator('#accessible');     
    this.addPrice = page.locator('#roomPrice');
    this.addRoomDetails = page.locator('#createRoom');
    this.wifiCheckbox = page.locator('#wifiCheckbox');
    this.createRoomButton = page.locator('#createRoom');
    this.deleteButton = page.locator('.roomDelete');
    this.viewRoom = this.page.locator("#view-room-btn");
    this.editButton = page.getByRole('button', { name: 'Edit' });
    this.updatePrice = this.page.locator("#update-price-btn");
    this.updatedPriceVisible = this.page.locator("#updated-price-visible");
    this.roomRows = page.locator('.row.g-4 .col-sm-1');
    this.rooms = page.locator('[data-testid="roomlisting"]');
    this.saveUpdateButton = page.locator('#update');

}
  
async openAdminRoomsHome(): Promise<void> {
    await this.page.goto("https://automationintesting.online/admin/rooms");
    //await expect(this.page).toHaveURL(/.*rooms/);
  }

async createRoom() {
  await this.createRoomButton.click();
}
async clickEdit() {
  await this.editButton.click();
  }

  // async clickUpdatePrice() {
  //   await this.updatePrice.dblclick();
  // }

  async clickSaveUpdate() {
    await this.saveUpdateButton.click();
  }
}