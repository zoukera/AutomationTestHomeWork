import { test as base } from "@playwright/test";
//import { test as setup } from "@playwright/test";
//import { LoginPage } from "../pages/login.page";
//import { MainPage } from "../pages/main.page";
import { AdminLoginPage } from "../pages/adminHome.page";
import { MainPageBooking } from "../pages/mainHome.page";
 
type Fixtures = {
  //loginPage: LoginPage;
  //mainPage: MainPage;
  adminLoginPage: AdminLoginPage;
  mainPageBooking: MainPageBooking;
};
 
export const test = base.extend<Fixtures>({
    // //loginPage: async ({ page }, use) => {
    //     await use(new LoginPage(page));
    // },
    // mainPage: async ({ page }, use) => {
    //     await use(new MainPage(page));
    // },
    adminLoginPage: async ({ page }, use) => {
        await use(new AdminLoginPage(page));
    },
    mainPageBooking: async ({ page }, use) => {
        await use(new MainPageBooking(page));
    }
});

//export setup("setup", async ({ page }, use) => {