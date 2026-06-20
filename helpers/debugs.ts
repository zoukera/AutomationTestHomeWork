import { Page } from "@playwright/test";
import process from "node:process";

export async function debugPause(page: Page) {
    if (process.env.PWDEBUG) {
        await page.pause();
    }
}